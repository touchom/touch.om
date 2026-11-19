# لحقه · Lahqa — Tap to Connect

Digital business cards for Oman. Each customer gets a short link (like `lahqa.om/ahmed`)
that you write once on an NFC card. Tapping the card opens their page.

## Build plan

| Phase | What | Status |
|---|---|---|
| 1 | Public card page with fake data | ✅ done |
| 2 | Login (email magic link, SMS later) + Supabase database | ⏳ next |
| 3 | 3-screen editor with live preview | |
| 4 | Admin page (list customers, copy link, disable page) | |
| 5 | Deploy on Vercel with custom domain | |

## Run it on your computer

You need **Node.js 20 or newer** (download from https://nodejs.org, pick "LTS").

```bash
npm install        # first time only: downloads the libraries
npm run dev        # starts the site
```

Then open http://localhost:3000 in your browser.

### Test pages (Phase 1 fake data)
- http://localhost:3000/ahmed — card with all 7 buttons
- http://localhost:3000/sara — card with only 2 buttons
- http://localhost:3000/closed — a disabled card (shows "page not found")
- http://localhost:3000/ahmed/vcf — downloads the contact file

Tip: to try it on your phone, make sure your phone and computer are on the same Wi-Fi,
then open `http://<your-computer-IP>:3000/ahmed` on the phone.

## Where things are

```
src/app/page.tsx            Home page (lahqa.om)
src/app/[slug]/page.tsx     The public card page (lahqa.om/ahmed)
src/app/[slug]/vcf/         "Save contact" file download
src/components/CardView.tsx How a card looks (also used for the editor preview)
src/lib/links.ts            The button types (WhatsApp, Instagram, ...) and their colors
src/lib/phone.ts            Phone numbers (+968 by default)
src/lib/slug.ts             Link-name rules and reserved words
src/lib/fake-data.ts        Pretend customers (Phase 1 only)
```
