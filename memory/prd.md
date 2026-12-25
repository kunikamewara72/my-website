# Rachivyora (formerly Grihum Earthy Studio) — Product Brief

## Original problem statement
Premium, elegant, responsive art gallery website for Grihum Earthy Studio Udaipur ("Where Art Meets Soul"). Awwwards-style motion (Framer Motion, Lenis), 5 pages (Home, Collection, Artists, Events, Contact), dark/light mode, Hindi/English local SEO. Later requests: real studio details, Google Business Profile link, WhatsApp enquiry per painting (name + price pre-filled), Search Console steps, full frontend + backend, every item clickable with full details. No payments, no login.

## Architecture
- Frontend: React (CRA), custom pushState routing in `src/App.js` (home) and `src/pages/Pages.js` (inner pages).
- `src/components/Details.js`: shared DetailModal (painting / artist / event), WhatsAppLink, StudioContact, enquiry form hook.
- `src/constants/studio.js`: single place for studio contact details, Google profile URL and WhatsApp message builders. `isSample: true` shows a visible "sample" note.
- `src/lib/api.js`: react-query hooks for paintings/artists/events, enquiry POST.
- Backend: FastAPI. `content.py` holds sample catalogue; `GET /api/paintings|artists|events`; `POST /api/enquiries` saves to MongoDB `enquiries` (no read endpoint).
- SEO: static head + noscript + minimal JSON-LD in `public/index.html`, `robots.txt`, `llms.txt`. No canonical/sitemap/og:image until a production domain is confirmed.

## Implemented
- Editorial home, 5 pages, dark/light mode, search and filters, responsive at 390px.
- Dec 2026: backend catalogue + saved enquiries; detail modals for every painting, artist and event with cross-links; WhatsApp button on every painting card and in details (title, artist, price, size pre-filled); WhatsApp reserve for events; both contact forms save to backend.
- Dec 2026: SEO cleanup — removed preview URLs and unverified phone/email/address from structured data; AI-crawler robots group; llms.txt; noscript content.
- Tested: /app/test_reports/iteration_2.json (all UI flows pass; backend tests in /app/backend/tests/test_api.py).

- Dec 2026: real phone/WhatsApp (+91 89520 27373) and email (info@grihumearthystudio.com) set in `constants/studio.js`, JSON-LD, noscript, llms.txt. Sample address/Instagram removed (only "Udaipur, Rajasthan" shown).
- Dec 2026: enquiry email alert to info@grihumearthystudio.com via Emergent managed email (`backend/emailer.py`, `email_guard.py`; background task, capped at 8 alerts per 10 min; enquiry is always saved).
- Dec 2026: painting share links `/collection/<slug>` open the collection with that painting's details; WhatsApp share + copy link in the detail view.

- Dec 2026: on-screen thank-you card with WhatsApp button after an enquiry. A thank-you email to the visitor was NOT built: the public form has no login, so emailing a typed-in address would let anyone send mail to strangers through the studio's sender.

- Dec 2026: painting wishlist (`lib/wishlist.js`, `components/Wishlist.js`): save from cards and details, kept in the browser, drawer with total and one-tap "Send list on WhatsApp".

- Dec 2026: Available/Sold tag on every painting (`status` field in `backend/content.py`: "available" or "sold"). Sold pieces switch the WhatsApp button to "Ask for a similar piece". All sample paintings are currently "available".

- Dec 2026: budget filter chips (Any / Under ₹25,000 / ₹25,000–₹40,000 / Above ₹40,000) on home and collection, combined with search and category (`BUDGETS` in `constants/studio.js`).

- Dec 2026: welcome screen (`components/Welcome.js`) shown once per browser session with a robotic browser voice saying "Welcome to Grihum Earthy Studio, Udaipur". Browsers block sound before a tap, so the voice plays on "Enter the studio" when auto-play is blocked; "Enter without sound" skips it. Voice is forced to an English voice (en-IN > en-GB > en-US) at full volume, preceded by a loud three-note WebAudio chime.

- Dec 2026: welcome voice is now a recorded file `frontend/public/welcome.mp3` (generated once with OpenAI TTS via the Emergent key; no runtime AI call). `Welcome.js` plays chime + recording through WebAudio with 2.2x gain, a limiter and a 55 Hz ring-modulator for the robot tone; device speech is only a fallback.

- Dec 2026: new brand logo (`components/Logo.js`): Mewar arch framing a clay sun over lake waves + "GRIHUM / Earthy Studio · Udaipur" wordmark; used in home header/footer, inner pages, welcome screen and `public/favicon.svg`.

- Dec 2026: site renamed to **Rachivyora** at the owner's request: all visible copy, page titles, meta/JSON-LD, noscript, llms.txt, WhatsApp messages, email sender name, welcome screen and recorded voice ("Welcome to Rachivyora, Udaipur"). New logo: "R" monogram in an arch with clay sun + "RACHIVYORA / Art Gallery · Udaipur" wordmark; favicon updated. Kept as-is: email info@grihumearthystudio.com, tagline, localStorage keys (`grihum-*`), preview URL.

- Dec 2026: welcome voice changed at owner's request to a soft, soothing female voice (OpenAI TTS "shimmer", regenerated `welcome.mp3`); robot ring-mod effect and loud square chime removed, replaced by a soft two-note bell.

- Dec 2026: welcome recording regenerated again as a softer, younger girl's voice (OpenAI TTS "nova").

## Pending — needs the studio owner
- Street address, Instagram, opening hours, Google Business Profile URL (fields in `constants/studio.js`; they appear automatically when filled).
- Search Console verification code (meta tag in `public/index.html`).

## Pending — needs the production domain
- canonical, og:url, og:image, JSON-LD url, `sitemap.xml`, `Sitemap:` line in robots.txt.

## Backlog
- P1: Real catalogue (photos, prices, bios, event dates) — owner has not shared any files or details yet.
- P1: Google Business Profile link, full address, Instagram, hours — still waiting for the owner to share them.
- P1: Real artwork photos, artist bios, prices and event dates (currently sample content in `backend/content.py`).
- P2: Owner panel to edit catalogue and read enquiries (needs owner login).
