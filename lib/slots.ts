import type { SlotDay } from "./leads";

// Fallback meeting slots when Google Calendar isn't connected yet.
// Next 5 working days (Mon–Sat), 11:00 / 13:00 / 15:00 / 17:00 IST.
export const SLOT_HOURS = [11, 13, 15, 17];
const IST_OFFSET_MIN = 330;
/** How far ahead a booking may be. The chatbot offers about a week; this leaves headroom. */
const MAX_BOOKING_DAYS = 14;

/**
 * True only for a time the chatbot could have offered: in the future, within
 * MAX_BOOKING_DAYS, Monday to Saturday, exactly on one of SLOT_HOURS (IST).
 * Stops a crafted request from booking (and sending invites for) any other time.
 */
export function isBookableSlot(iso: string, now = Date.now()) {
  const t = Date.parse(iso);
  if (Number.isNaN(t) || t <= now || t > now + MAX_BOOKING_DAYS * 86400000) return false;
  const ist = new Date(t + IST_OFFSET_MIN * 60000);
  return (
    ist.getUTCDay() !== 0 &&
    SLOT_HOURS.includes(ist.getUTCHours()) &&
    ist.getUTCMinutes() === 0 &&
    ist.getUTCSeconds() === 0 &&
    ist.getUTCMilliseconds() === 0
  );
}

/** Label for a booked slot, e.g. "Wed, 16 Dec, 11:00 IST". Built on the server, never taken from the request. */
export function slotLabel(iso: string, lang: "en" | "hi" = "en") {
  const d = new Date(iso);
  const day = d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
  return `${day}, ${time} IST`;
}

export function fallbackSlots(days = 5, lang: "en" | "hi" = "en"): SlotDay[] {
  const out: SlotDay[] = [];
  const nowIst = new Date(Date.now() + IST_OFFSET_MIN * 60000);
  const cursor = new Date(Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate()));
  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  while (out.length < days) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay() === 0) continue; // Sunday
    const y = cursor.getUTCFullYear(), m = cursor.getUTCMonth(), d = cursor.getUTCDate();
    const date = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const label = new Date(Date.UTC(y, m, d, 6)).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
    out.push({
      date,
      label,
      slots: SLOT_HOURS.map((h) => ({
        start: new Date(Date.UTC(y, m, d, h, 0) - IST_OFFSET_MIN * 60000).toISOString(),
        label: `${String(h).padStart(2, "0")}:00`,
      })),
    });
  }
  return out;
}
