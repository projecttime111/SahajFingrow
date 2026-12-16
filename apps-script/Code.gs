/**
 * Sahaj FinGrow lead backend (Google Apps Script).
 *
 * What it does
 *   - Saves every lead from the website (chatbot + forms) as a row in the "Leads" sheet
 *   - Emails you about each new lead (and sends the visitor a short confirmation)
 *   - Creates a Google Calendar event, with the visitor invited, when a call is booked
 *   - Returns free call slots from your calendar so the chatbot never double-books
 *   - Serves the list of leads and status/notes updates to the website's /admin panel
 *
 * Setup: see README.md, step 2. In short:
 *   1. Create a Google Sheet → Extensions → Apps Script → paste this file.
 *   2. Project Settings → Script properties → add:
 *        SECRET        (required) same value as SHEETS_SECRET in the website's env vars
 *        NOTIFY_EMAIL  (optional) where lead alerts go. Default: the script owner
 *        CALENDAR_ID   (optional) calendar for bookings. Default: your main calendar
 *        AUTO_REPLY    (optional) "false" to stop confirmation emails to visitors
 *   3. Project Settings → Time zone → (GMT+05:30) India Standard Time.
 *   4. Run the `setup` function once and approve the permissions.
 *   5. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *      Copy the /exec URL into SHEETS_WEBHOOK_URL.
 */

const SHEET_NAME = 'Leads';
const HEADERS = ['id', 'createdAt', 'source', 'name', 'phone', 'email', 'company', 'interest', 'message',
  'meetingStart', 'meetingLabel', 'lang', 'page', 'status', 'notes', 'calendarEventId'];
const TZ = 'Asia/Kolkata';
const SLOT_HOURS = [11, 13, 15, 17];
const SLOT_MINUTES = 30;
const STATUSES = ['New', 'Contacted', 'Meeting booked', 'Won', 'Lost'];

/** Run once from the editor to create the sheet and grant permissions. */
function setup() {
  sheet_();
  calendar_().getName();
  Logger.log('Mail quota left today: ' + MailApp.getRemainingDailyQuota());
  Logger.log('Setup complete. Now deploy as a web app.');
}

function doGet() {
  return json_({ ok: true, service: 'sahaj-fingrow-leads' });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || body.secret !== secret) return json_({ ok: false, error: 'Unauthorized' });

    switch (body.action) {
      case 'lead': return json_(addLead_(body.lead || {}));
      case 'list': return json_({ ok: true, leads: listLeads_() });
      case 'update': return json_(updateLead_(body));
      case 'slots': return json_({ ok: true, days: freeSlots_(Math.min(Number(body.days) || 5, 10), body.lang === 'hi' ? 'hi' : 'en') });
      default: return json_({ ok: false, error: 'Unknown action' });
    }
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String((err && err.message) || err) });
  }
}

/* ---------------- Leads ---------------- */

function addLead_(l) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const id = Utilities.getUuid().split('-')[0];
    const createdAt = new Date().toISOString();

    let eventId = '';
    let clash = false;
    if (l.meetingStart) {
      const start = new Date(l.meetingStart);
      const end = new Date(start.getTime() + SLOT_MINUTES * 60000);
      const cal = calendar_();
      if (cal.getEvents(start, end).some(function (ev) { return !ev.isAllDayEvent(); })) {
        clash = true; // someone took the slot a moment ago
      } else {
        const opts = {
          description: [
            'Booked from sahajfingrow.com (' + (l.source || 'website') + ')',
            'Name: ' + (l.name || ''),
            'Company: ' + (l.company || '-'),
            'Phone/WhatsApp: ' + (l.phone || ''),
            'Email: ' + (l.email || '-'),
            'Interest: ' + (l.interest || ''),
            l.message ? 'Message: ' + l.message : '',
          ].filter(String).join('\n'),
        };
        if (l.email) { opts.guests = l.email; opts.sendInvites = true; }
        const ev = cal.createEvent('Sahaj FinGrow call: ' + (l.name || 'New lead') + (l.company ? ' (' + l.company + ')' : ''), start, end, opts);
        ev.addPopupReminder(15);
        eventId = ev.getId();
      }
    }

    const rec = {
      id: id,
      createdAt: createdAt,
      source: l.source || '',
      name: l.name || '',
      phone: l.phone || '',
      email: l.email || '',
      company: l.company || '',
      interest: l.interest || '',
      message: l.message || '',
      meetingStart: clash ? '' : (l.meetingStart || ''),
      meetingLabel: clash ? 'Requested ' + (l.meetingLabel || '') + ' (slot taken, call to reschedule)' : (l.meetingLabel || ''),
      lang: l.lang || 'en',
      page: l.page || '',
      status: l.meetingStart && !clash ? 'Meeting booked' : 'New',
      notes: '',
      calendarEventId: eventId,
    };

    const row = sh.getLastRow() + 1;
    const range = sh.getRange(row, 1, 1, HEADERS.length);
    range.setNumberFormat('@'); // store everything as text: keeps +91 numbers intact and blocks formulas
    range.setValues([HEADERS.map(function (h) { return String(rec[h] == null ? '' : rec[h]); })]);

    notifyOwner_(rec);
    autoReply_(rec);
    return { ok: true, id: id, calendar: eventId ? 'created' : (clash ? 'clash' : 'none') };
  } finally {
    lock.releaseLock();
  }
}

function listLeads_() {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const values = sh.getRange(2, 1, n, HEADERS.length).getDisplayValues();
  return values
    .filter(function (r) { return r[0]; })
    .map(function (r) {
      const o = {};
      HEADERS.forEach(function (h, i) { o[h] = r[i]; });
      return o;
    });
}

function updateLead_(body) {
  if (body.status && STATUSES.indexOf(body.status) === -1) return { ok: false, error: 'Unknown status' };
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return { ok: false, error: 'Not found' };
  const ids = sh.getRange(2, 1, n, 1).getDisplayValues();
  for (let i = 0; i < ids.length; i++) {
    if (ids[i][0] === body.id) {
      const row = i + 2;
      if (body.status) sh.getRange(row, HEADERS.indexOf('status') + 1).setNumberFormat('@').setValue(body.status);
      if (typeof body.notes === 'string') sh.getRange(row, HEADERS.indexOf('notes') + 1).setNumberFormat('@').setValue(body.notes);
      return { ok: true };
    }
  }
  return { ok: false, error: 'Not found' };
}

/* ---------------- Calendar slots ---------------- */

function freeSlots_(count, lang) {
  const cal = calendar_();
  const out = [];
  const now = new Date();
  let d = new Date(now.getTime());
  let guard = 0;
  while (out.length < count && guard++ < 20) {
    d = new Date(d.getTime() + 86400000);
    const dow = Number(Utilities.formatDate(d, TZ, 'u')); // 1 = Mon … 7 = Sun
    if (dow === 7) continue;
    const ymd = Utilities.formatDate(d, TZ, 'yyyy-MM-dd');
    const dayStart = Utilities.parseDate(ymd + ' 00:00', TZ, 'yyyy-MM-dd HH:mm');
    const dayEnd = new Date(dayStart.getTime() + 86400000);
    const events = cal.getEvents(dayStart, dayEnd).filter(function (ev) { return !ev.isAllDayEvent(); });
    const slots = SLOT_HOURS.map(function (h) {
      const hh = (h < 10 ? '0' : '') + h + ':00';
      const s = Utilities.parseDate(ymd + ' ' + hh, TZ, 'yyyy-MM-dd HH:mm');
      const e = new Date(s.getTime() + SLOT_MINUTES * 60000);
      const busy = events.some(function (ev) { return ev.getStartTime() < e && ev.getEndTime() > s; });
      return busy || s < now ? null : { start: s.toISOString(), label: hh };
    }).filter(Boolean);
    out.push({ date: ymd, label: dayLabel_(d, dow, lang), slots: slots });
  }
  return out;
}

function dayLabel_(d, dow, lang) {
  if (lang !== 'hi') return Utilities.formatDate(d, TZ, 'EEE, d MMM');
  const days = ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'];
  const months = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
  const day = Number(Utilities.formatDate(d, TZ, 'd'));
  const month = Number(Utilities.formatDate(d, TZ, 'M'));
  return days[dow - 1] + ', ' + day + ' ' + months[month - 1];
}

/* ---------------- Email ---------------- */

function notifyOwner_(r) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || Session.getEffectiveUser().getEmail();
  if (!to) return;
  const rows = [
    ['Name', r.name], ['Company', r.company], ['Phone / WhatsApp', r.phone], ['Email', r.email],
    ['Interest', r.interest], ['Call', r.meetingLabel || '-'], ['Message', r.message || '-'],
    ['Source', r.source + ' · ' + (r.lang === 'hi' ? 'Hindi' : 'English') + ' · ' + r.page],
  ];
  const wa = 'https://wa.me/' + r.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1');
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;color:#13212B">' +
    '<h2 style="color:#0F7B5F;margin:0 0 12px">New lead: ' + esc_(r.name) + '</h2>' +
    '<table cellpadding="6" style="border-collapse:collapse">' +
    rows.map(function (x) { return '<tr><td style="color:#44545F"><b>' + x[0] + '</b></td><td>' + esc_(x[1]) + '</td></tr>'; }).join('') +
    '</table><p><a href="' + wa + '">Reply on WhatsApp</a></p></div>';
  const opts = { to: to, subject: 'New lead: ' + r.name + ' (' + r.interest + ')' + (r.meetingLabel ? ' · call ' + r.meetingLabel : ''), htmlBody: html, name: 'Sahaj FinGrow website' };
  if (r.email) opts.replyTo = r.email;
  MailApp.sendEmail(opts);
}

function autoReply_(r) {
  if (!r.email) return;
  if (PropertiesService.getScriptProperties().getProperty('AUTO_REPLY') === 'false') return;
  const hi = r.lang === 'hi';
  const subject = hi ? 'Sahaj FinGrow से संपर्क करने के लिए धन्यवाद' : 'Thanks for contacting Sahaj FinGrow';
  const call = r.meetingStart
    ? (hi ? 'आपकी कॉल ' + r.meetingLabel + ' को तय है। कैलेंडर इनवाइट अलग से आएगा।' : 'Your call is booked for ' + r.meetingLabel + '. A calendar invite is on its way.')
    : (hi ? 'हमारी टीम एक कामकाजी दिन में आपसे संपर्क करेगी।' : 'Our team will get in touch within one working day.');
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;color:#13212B;line-height:1.6">' +
    '<p>' + (hi ? 'नमस्ते ' : 'Hi ') + esc_(r.name) + ',</p>' +
    '<p>' + (hi ? 'आपका संदेश हमें मिल गया है। ' : 'We have received your details. ') + esc_(call) + '</p>' +
    '<p>' + (hi ? 'जल्दी बात करनी हो तो WhatsApp करें: ' : 'Need us sooner? WhatsApp us: ') + '<a href="https://wa.me/919922236488">+91 99222 36488</a></p>' +
    '<p>Sahaj FinGrow<br>Wakad, Pune</p></div>';
  MailApp.sendEmail({ to: r.email, subject: subject, htmlBody: html, name: 'Sahaj FinGrow' });
}

/* ---------------- Helpers ---------------- */

function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  const ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#E4F2EA');
  }
  return sh;
}

function calendar_() {
  const id = PropertiesService.getScriptProperties().getProperty('CALENDAR_ID');
  return id ? CalendarApp.getCalendarById(id) : CalendarApp.getDefaultCalendar();
}

function esc_(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
