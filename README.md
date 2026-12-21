# GroNiq: marketing website

Marketing site for **GroNiq**, Delta Infosoft's GST-ready accounting software, and **GroNiq AI**, the AI assistant built into it.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 and `motion`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

## Where things live

| Path | What |
|---|---|
| `content/` | **All copy and facts.** `site.ts` (company facts, contact, offices, stats, partners), `features.ts`, `industries.ts`, `faqs.ts`, `deltaiq.ts` (the GroNiq AI question library), `nav.ts`. Edit text here, not in components. |
| `content/demo-data.ts` | **Dummy data** for the invented "Kesar Demo Industries": customers, suppliers, banks, monthly figures, GST, invoices. Every demo and the Sample demo read from it, and the totals add up. Nothing here comes from a real company or from the iERP demo app. |
| `app/sample-demo/`, `components/free-demo/` | The **Sample demo** (self-try, at `/sample-demo`; the old `/free-demo` link redirects): a clickable GroNiq dashboard (dashboard, invoices, receivables, payables, cash & bank, GST, reports), period/branch filters, a GST invoice form (CGST+SGST or IGST), a guided tour and GroNiq AI. Runs in the browser; nothing is saved. |
| `app/` | Pages: `/`, `/ai`, `/features`, `/gst-tds`, `/industries` (+ 6 industry pages), `/integrations`, `/switch-to-groniq`, `/pricing`, `/sample-demo`, `/demo` (book a live demo), `/about`, `/contact`, `/privacy`, `/terms`, the 404 page, `sitemap.xml`, `robots.txt`, OG image and icon. |
| `lib/deltaiq/` | **GroNiq AI answer engine.** `query.ts` turns a question (English, Hindi or Gujarati, script or romanised) into a structured query: topic, months, comparison, branch, customer, supplier, invoice, bank, tax. `answer.ts` works out every figure from `content/demo-data.ts`, so answers are exact and never guessed. `ai.ts` + `app/api/deltaiq/route.ts` optionally let Claude read the question (structured output into the same query shape); the numbers still come from `answer.ts`. |
| `lib/assistant/`, `components/layout/assistant-panel.tsx` | **GroNiq AI website assistant** (the "Ask GroNiq AI" button, Alt+K). `knowledge.ts` is everything it knows about GroNiq, built from `content/` (features, industries, plans, FAQs, offices, stats) plus a few hand-written entries (pricing, switching from Tally, support, contact, trust). `answer.ts` scores a question against it and routes it: questions about the demo company's books go to `lib/deltaiq`, questions about GroNiq to the knowledge base, anything else gets "I don't have that on this website" with links, never a guess. It also knows which page the visitor is on. |
| `components/film/` | **Motion-graphic films.** `engine.tsx` (a frame-exact player: chapters, captions, full screen, export mode), `brand-film.tsx` (the 26-second "From ledger to intelligence" brand film, one continuous scene, no figures), `product-film.tsx` (Record, Comply, Understand, Ask, Control) and `tour-film.tsx` (a six-step tour guide of the Free demo, using the Free demo's own figures). The brand film plays silently on loop in the home hero; the others are on `/free-demo` and `/watch`. |
| `public/videos/` | MP4 exports of both films (1080p) for WhatsApp, YouTube or sales decks. Re-export after changing a film (see below). |
| `app/actions/lead.ts` | Demo request form handler (validation, honeypot, rate limit). |
| `lib/leads.ts` | Where leads go. Set `LEAD_WEBHOOK_URL` to forward each request as JSON (Zoho CRM, Delta iCRM, any webhook). |
| `components/signature/` | The interactive pieces: GroNiq AI chat, question library, plan finder (lead form), feature orbit (GroNiq at the centre with its features, home page), Delta iERP orbit (`/integrations`), keyboard playground, auto-posting ledger, GSTR-2B match, approval relay, profit bridge, ecosystem orbit, time calculator, bahi-khata timeline. |
| `components/product-ui/` | Coded copies of GroNiq screens (sample data). |
| `app/globals.css` | Brand tokens (GroNiq teal `brand`, blue `ocean`, orange `accent`, amber `sun`, night "Intelligence mode"), utilities and animations. |

## Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL for canonical links, sitemap and OG tags. Defaults to `https://groniq.ai`. |
| `LEAD_WEBHOOK_URL` | Optional. Demo requests are POSTed here as JSON. Without it, requests are only logged on the server. |
| `ANTHROPIC_API_KEY` | Optional. When set, Claude reads each typed GroNiq AI question (better with unusual wording). Without it the built-in parser answers. Figures are calculated by `lib/deltaiq/answer.ts` either way. 20 questions per visitor per 10 minutes. |
| `DELTAIQ_AI` | Set to `off` to keep the built-in parser even when a key is set. |
| `DELTAIQ_MODEL` | Optional model override for the AI reader. Defaults to `claude-opus-5-5`. |

## Design notes

- **Brand: GroNiq (Accounts + AI), domain groniq.ai.** Colours come from the GroNiq logo (`public/brand/groniq-*`): teal `#18A8A8` and deep teal `#0B7D89` (the shield and wordmark, Tailwind `brand-*`), blue `#249CC0` (the top of the shield, `ocean-*`) and orange `#F8B030` (the check, `accent-*`; light amber on dark backgrounds is `sun-*`). Teal is for the accounts, orange for AI and highlights, so "Accounts + AI" shows in the colours too. Success states (Paid, Matched, upward changes) use teal; past due uses rose. Inter for headings and body text.
- **Creative concept, "Grow with confidence"** (from the GroNiq mark: a shield for trust, a check for books that are right, a rising arrow for growth):
  - the home hero is the brand film (`components/film/brand-film.tsx`), which ends on the mark: the shield draws itself, the check ticks, the arrow sweeps up into a growth curve; the headline carries a drawn amber underline;
  - the rising growth arrow runs through the page backgrounds (`components/sections/motion-background.tsx`);
  - an orange tab, the check colour, sits on top of key cards (the `fold` utility in `globals.css`);
  - light sections for the product, a deep blue-teal "Intelligence mode" wherever GroNiq AI appears.
- **GroNiq + AI content:** "Books by GroNiq. Answers by AI." equation, a role-based question library that plays answers in the GroNiq AI chat (`components/signature/ask-library.tsx`) and the "What you can ask" topic grid on `/ai`.
- **GroNiq AI side panel** (like Gemini in Chrome): the "Ask GroNiq AI" button or **Alt+K** opens a docked chat on the right, with no blur, so the site stays usable and the chat stays open while you move between pages. On screens 1440px and wider it pushes the page left (the GST & TDS link and the header's Free demo button hide to make room, the CSS lives in `globals.css` under `--assistant-w`); from 768px it sits over the page; on phones it is a bottom sheet. It shows the page you are on, suggestions for that page, links to book a demo, and answers both "what is GroNiq" questions and questions about the demo books. Esc closes it.
- **Demo names:** "Try sample demo" is the self-try dashboard (`/sample-demo`); "Book a live demo" is the demo with Delta's team (`/demo`). Use only these two names.
- **Home hero** (`app/page.tsx`): a centred, cinematic hero. "Accounting that answers back.", an ask bar that answers from sample books, two calls to action, and below them the brand film (`components/film/brand-film.tsx`, `<BrandFilm bare />`) as a silent autoplaying loop: bahi-khata ledger → software → GST compliance → asking in English/Hindi → growth and the GroNiq lockup. Phones get a shorter version (one call to action, one proof point, no stats band). Reduced motion shows the final lockup frame, still.
- **Industry pages** (`app/industries/[slug]/page.tsx`, `components/film/industry-film.tsx`): a dark hero like the home page with a headline, two buttons and a silent looping film below it, "How work moves in {industry}". One component serves all six industries: it reads the industry's `flow` steps (icon, label, title, sentence) from `content/industries.ts` and draws an intro (the industry's icon and name), then a glowing token travelling along a track, lighting each step with a pulse and showing its title and sentence, then the industry's one-line promise with the GroNiq mark. Its length follows the number of steps (about 16–21 s). Like the other films every frame is a pure function of time (preview a frame with `/industries/<slug>?render=1&film=industry-<slug>` and `window.__films[...].seek(ms)`). Phones show the film plus a "See the steps" button that opens the same steps as a tappable vertical list (`components/industry/industry-flow.tsx`). The GroNiq AI chat sits in its own "Ask your books" section lower down (opens on a tap on phones). To add an industry, add an entry with `flow` steps to `content/industries.ts`.
- **Home GST section** (`components/sections/gst-section.tsx`, copy in `content/gst.ts`): three steps (download, upload, match), the four places a supplier bill lands (Matched, Amount differs, Missing in books, Missing in 2B) and what to do about each, and the rest of GST and TDS. No sample figures or invented supplier names. The interactive GSTR-2B match with sample data is still on `/gst-tds`.
- **Home page, 12 sections, told as one story for a first-time visitor:** hero (what GroNiq is) → "Built for" strip (who it is for) → from bahi-khata to AI (why now) → "Books by GroNiq. Answers by AI." (the idea in one line) → Inside GroNiq (what is in the books) → Switch from Tally or Excel (can we move?) → Ask your books anything (try GroNiq AI) → Mobile experience and the WhatsApp bot (anywhere) → GST (compliance) → plan finder (your setup) → FAQ → closing call to action. Approvals and the profit bridge are on Features, the keyboard demo on Features and Switch, the tour film on Sample demo. The month-end calculator is not shown anywhere at the moment.
- **Readable on phones:** below 768px no text is smaller than 12px (one rule in `app/globals.css`; film stages excluded), and form fields are 16px so iPhones don't zoom in when one is tapped. On phones (below 640px) the round GroNiq AI and WhatsApp buttons give way to one bottom action bar (`components/layout/mobile-action-bar.tsx`: Ask AI, WhatsApp, Book a live demo, or Call us on `/demo` and `/contact`); it slides away while the visitor scrolls down or types and comes back on scroll up. The phone menu also has Call and WhatsApp buttons, and footer links have taller tap areas. **The home page is shorter on phones** (about 12,400px instead of 18,700px; tablets and desktops are unchanged): the drawn shield in the hero, the three equation cards (one line instead), the "How long it takes" card in Switch, the four points under the app screens, the FAQ topic list and contact card are hidden below 768px. The GSTR-2B demo, the plan finder and the second and third FAQ topics sit behind a button that opens them in place (`components/ui/expand-on-phones.tsx`; the content stays in the page, and `/#plan-finder` opens the plan finder). The Sample demo shows its 4 key figures first on phones, tables turn into lists, chart labels are HTML text, and Features shows the dense screen pictures only from tablets up.
- **No competitor names or invented customers:** Zoho and Odoo are not mentioned; the Customers page and the illustrative stories were removed (`/customers` redirects to About). Add real customer stories only with each customer's written permission.
- **Pricing** (`app/pricing/page.tsx`, `content/plans.ts`): a free Sample demo column and three plans, each with its own colour, headline, best-for chips, button and "Everything in X, plus" list; an "Included in every plan" strip and a Compare plans table. Add `price` to a plan to show "From ₹…".
- **Plan finder** (`components/signature/plan-finder.tsx`, on Home and `/ai`): four questions (business, size, current software, priorities) give a plan from `content/plans.ts`, the modules to switch on, how Delta moves the data and GroNiq AI questions to try, then a short demo form. Leads arrive with `source: plan-finder` and the answers in `message`.
- **Heading pills** ("eyebrows") show an icon that matches their words, from `lib/eyebrow-icons.ts`; industry pages use the industry's own icon. Add a line there when you add a new eyebrow.
- **Navigation:** Home, Features (the parts of GroNiq, from `content/features.ts`), GroNiq AI, Industries, GST & TDS, Pricing and Company. The current page or section is highlighted (`aria-current`).
- **Page frame, matched to deltainfosoft.com:** `Container` (`components/ui/primitives.tsx`) is `max-w-7xl` (1280px) with `px-4 sm:px-6 lg:px-8`; the header runs full width with `px-4 sm:px-6`, like Delta's. Sections use `py-12 md:py-20` (48px on phones, 80px from tablets up). Section titles are 48px semibold Inter, the home headline 84px bold, as on Delta's site.
- **Home hero:** deep blue-teal, the GroNiq mark drawn live with floating proof cards, an "Ask GroNiq AI" bar that answers real questions from the dummy books (it opens the GroNiq AI side panel), and the product film below.
- **GroNiq AI is exact:** typed questions go through `lib/deltaiq` and every number is calculated, so it agrees with the Sample demo to the rupee. Out-of-scope questions (stock, payroll, forecasts) get an honest "not in these books"; requests to create or delete get "I only read".
- **Film player options:** `bare` (no controls or click-to-pause, for use as a hero background loop), `badge` (the "Sample data" tag, on by default) and `poster` (the still frame, in ms, shown under reduced motion).
- **Films:** every frame is a pure function of time, which makes chapters, scrubbing and exact MP4 export possible. To re-export: `npm run build && npm start`, then open `/watch?render=1&film=product` (or `tour`, or `brand`) and capture frames with `window.__films.product.seek(ms)`; the script used is described in `docs/TODO-owner.md` item 23.
- All figures in demos come from one dummy dataset for an invented company, "Kesar Demo Industries" (`content/demo-data.ts`), and are labelled as dummy data.
- `<html>` and `<body>` carry `suppressHydrationWarning` because browser extensions (password managers, translators, Grammarly) add attributes to them before React loads, which shows up as an "Issue" in `next dev`.
- Every animation has a reduced-motion fallback. Demos below the fold mount when they scroll near (`components/lazy-demo.tsx`) to keep the first load light.

## Before launch

See [`docs/TODO-owner.md`](docs/TODO-owner.md) for decisions only Delta Infosoft can make (domain, pricing, lead destination, logo files, client logo permissions, legal text).

Research and the original brief: [`docs/01-analysis.md`](docs/01-analysis.md), [`docs/02-master-prompt.md`](docs/02-master-prompt.md).
