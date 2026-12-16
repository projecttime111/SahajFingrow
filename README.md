# sahajfingrow.com

Website for **Sahaj FinGrow** (AI consultancy & solutions) and its product **Sahaj Lens** (AI for Tally and ERP).

- **Next.js 15** (App Router) + **Tailwind CSS** + **GSAP ScrollTrigger** for the scroll animations
- **English / हिंदी** toggle on every page (remembered per visitor)
- **Lead chatbot** that captures name, phone, email, company, interest, and books a 30-minute call on free slots from your Google Calendar
- **Contact forms** on the home page and the Lens page
- Every lead goes to **one Google Sheet**, triggers an **email to you**, sends the visitor a **confirmation**, and (for bookings) creates a **Google Calendar event** with the visitor invited
- **Admin panel** at `/admin` (password-protected): all leads in one place, search and filters, status and notes, upcoming calls, CSV export

## Pages

| Path | What it is |
|---|---|
| `/` | Home: hero, services, pinned "ledger to decision" story, Sahaj Lens product section with every use case, sectors (horizontal scroll), savings calculator, process, use-case scenarios, FAQ, contact |
| `/lens` | Sahaj Lens product page: four core jobs, the story, all use cases, ask-your-books demo, connectors, calculator, why Lens, FAQ, beta sign-up |
| `/admin` | Leads dashboard (login at `/admin/login`) |

## 1. Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local    # then fill in the values (see step 2 and 3)
npm run dev                   # http://localhost:3000
```

Without the Google settings the site still works: leads are printed in the terminal instead of saved, and the chatbot shows default time slots.

## 2. Connect Google Sheets, Gmail and Calendar (free, about 10 minutes)

1. Go to [sheets.new](https://sheets.new) and create a sheet named **Sahaj FinGrow Leads**.
2. In the sheet: **Extensions → Apps Script**. Delete the sample code, paste everything from `apps-script/Code.gs`, and save.
3. **Project Settings** (gear icon):
   - Set **Time zone** to *(GMT+05:30) India Standard Time*.
   - Under **Script properties**, add:
     - `SECRET`: a long random string. Generate one with `openssl rand -hex 32`, or use any password generator.
     - `NOTIFY_EMAIL`: `dhruvdc.07@gmail.com` (where new-lead alerts go)
     - Optional: `CALENDAR_ID` (defaults to your main Google Calendar), `AUTO_REPLY` = `false` to stop confirmation emails to visitors.
4. Back in the editor, choose the **setup** function in the toolbar and click **Run**. Approve the permissions (Sheets, Gmail, Calendar). This creates the `Leads` tab.
5. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** (the `SECRET` keeps it private)
   - Click **Deploy** and copy the URL ending in `/exec`.
6. Put these in `.env.local` (and later in Vercel):
   ```
   SHEETS_WEBHOOK_URL=<the /exec URL>
   SHEETS_SECRET=<the same SECRET as step 3>
   ```

When you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

Call slots: Mon–Sat at 11:00, 13:00, 15:00 and 17:00 IST, 30 minutes each, skipping anything already on your calendar. To change them, edit `SLOT_HOURS` in **both** `Code.gs` and `lib/slots.ts`. The website only accepts bookings at the hours in `lib/slots.ts`, so if the two lists differ, some bookings will be refused.

## 3. Admin panel

Set in `.env.local` / Vercel:

```
ADMIN_PASSWORD=<a strong password>
ADMIN_SESSION_SECRET=<another random string, 32+ characters>
```

Open `/admin`, sign in, and you'll see every lead from the chatbot and forms. Status and notes you change in the panel are written back to the Google Sheet, so the sheet and panel always match. Sessions last 12 hours. After 5 wrong passwords, login is blocked for 15 minutes.

## 4. Bot protection (Cloudflare Turnstile, free, about 5 minutes)

Every lead makes your Google account send an email (and, for bookings, a calendar invite) to the address the visitor typed. Turnstile stops bots from using that to send mail in your name. It is invisible for almost every visitor; a checkbox appears only when Cloudflare is unsure.

1. Sign up at [dash.cloudflare.com](https://dash.cloudflare.com) (free, no domain needed) → **Turnstile** → **Add widget**.
2. Widget name: *Sahaj FinGrow*. Hostnames: your domain (e.g. `sahajfingrow.com`), your `*.vercel.app` address, and `localhost`. Widget mode: **Managed**.
3. Copy the two keys into `.env.local` (and later Vercel):
   ```
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site key>
   TURNSTILE_SECRET_KEY=<secret key>
   ```
4. Restart `npm run dev` (or redeploy on Vercel: the site key is built into the page).

Turnstile is on only when both keys are set. Without them the site still works, protected only by the per-IP limit and the hidden honeypot field.

Whether or not Turnstile is on, the server also refuses booking times the chatbot never offered, and links in the name and company fields. It writes the call time shown in emails and invites itself instead of using the visitor's text.

## 5. Put it online (Vercel, free tier)

1. Push this folder to a new **private** GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repository. Framework is detected as Next.js.
3. Add the environment variables from `.env.example` (Settings → Environment Variables), then **Deploy**.
4. Test: open the site, finish one chat booking, and check the Sheet, your email, your calendar and `/admin`.

## 6. Domain

You haven't bought the domain yet. Check **sahajfingrow.com**, and ideally also **sahajfingrow.in**, at any registrar (GoDaddy, Namecheap, Hostinger, BigRock). Then in Vercel: **Project → Settings → Domains → Add** and follow the DNS instructions it shows. Set `NEXT_PUBLIC_SITE_URL` to the final address.

Email on your domain (for example hello@sahajfingrow.com) can come later through Google Workspace or Zoho Mail. When you switch, update `SITE.email` in `lib/site.ts` and `NOTIFY_EMAIL` in Apps Script.

## Editing content

| What | File |
|---|---|
| Headlines, buttons, section text (English + Hindi) | `lib/dict.ts` |
| Services, Lens use cases, sectors, scenarios, FAQ, connectors | `lib/content.ts` |
| Chatbot messages, form messages, Lens page text | `lib/strings.ts` |
| Email, phone, address, WhatsApp link | `lib/site.ts` |
| Colours and fonts | `tailwind.config.ts` and the `:root` block in `app/globals.css` |

Every text item has an `en` and a `hi` version. Edit both.

## Content notes

Confirmed by the owner (December 2026): all 16 Lens use cases work today; "we sign an NDA" and "every action is logged" are true; office hours are Mon–Sat, 10:00–19:00 IST. The site shows only "Wakad, Pune" as the address.

Still worth knowing:

- **Connectors** (`LOGOS`): the copy says Tally Prime is live in beta and others are rolling out. Update it as connectors go live.
- **Scenarios** are labelled as illustrative, not client results. Replace them with real case studies once you have clients.
- **Sample numbers** in the hero, story and demo (party names, ₹ amounts) are fictional and labelled "Sample data".
- **Hindi**: have a native speaker read it once. It is written in everyday business Hindi with English technical terms.
- The **savings calculator** is labelled as an estimate based on the visitor's inputs.

## Project structure

```
app/
  page.tsx            home
  lens/page.tsx       Sahaj Lens product page
  admin/              leads dashboard + login
  api/lead            saves a lead (validation, slot check, honeypot, Turnstile, rate limit)
  api/slots           free call slots from Google Calendar
  api/admin/*         login, logout, list/update leads
components/           one file per section (Hero, Story, Sectors, ChatWidget, ...)
lib/                  content, translations, lead types, auth, Apps Script client
apps-script/Code.gs   Google Apps Script backend (Sheet + Gmail + Calendar)
middleware.ts         protects /admin and /api/admin
```

## Notes

- Animations respect the visitor's "reduce motion" setting. Pinned and horizontal-scroll sections run on screens wider than 960px. On phones the same content stacks normally.
- Fonts (Sora, Manrope, Noto Sans Devanagari) are self-hosted from npm, so nothing loads from Google Fonts.
- The rate limits are per server instance, which only slows down casual repeats. Turnstile (step 4) is the real bot protection: turn it on before going live.
