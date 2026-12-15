# Delta iAccount + AI: marketing website

Marketing site for **Delta iAccount**, Delta Infosoft's GST-ready accounting software, and **DeltaIQ**, the AI assistant built into it.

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
| `content/` | **All copy and facts.** `site.ts` (company facts, contact, offices, stats, illustrative stories), `features.ts`, `industries.ts`, `faqs.ts`, `deltaiq.ts` (the DeltaIQ question library), `nav.ts`. Edit text here, not in components. |
| `content/demo-data.ts` | **Dummy data** for the invented "Kesar Demo Industries": customers, suppliers, banks, monthly figures, GST, invoices. Every demo and the Free demo read from it, and the totals add up. Nothing here comes from a real company or from the iERP demo app. |
| `app/free-demo/`, `components/free-demo/` | The **Free demo**: a clickable iAccount dashboard (dashboard, invoices, receivables, payables, cash & bank, GST, reports), period/branch filters, a GST invoice form (CGST+SGST or IGST), a guided tour and DeltaIQ. Runs in the browser; nothing is saved. |
| `app/` | Pages: `/`, `/ai`, `/features`, `/gst-tds`, `/industries` (+ 6 industry pages), `/integrations`, `/switch-to-iaccount`, `/pricing`, `/customers`, `/demo`, `/about`, `/contact`, `/privacy`, `/terms`, the 404 page, `sitemap.xml`, `robots.txt`, OG image and icon. |
| `lib/deltaiq/` | **DeltaIQ answer engine.** `query.ts` turns a question (English, Hindi or Gujarati, script or romanised) into a structured query: topic, months, comparison, branch, customer, supplier, invoice, bank, tax. `answer.ts` works out every figure from `content/demo-data.ts`, so answers are exact and never guessed. `ai.ts` + `app/api/deltaiq/route.ts` optionally let Claude read the question (structured output into the same query shape); the numbers still come from `answer.ts`. |
| `components/film/` | **Motion-graphic films.** `engine.tsx` (a frame-exact player: chapters, captions, full screen, export mode), `product-film.tsx` (Record, Comply, Understand, Ask, Control) and `tour-film.tsx` (a six-step tour guide of the Free demo, using the Free demo's own figures). Shown in the home hero, on `/free-demo` and on `/watch`. |
| `public/videos/` | MP4 exports of both films (1080p) for WhatsApp, YouTube or sales decks. Re-export after changing a film (see below). |
| `app/actions/lead.ts` | Demo request form handler (validation, honeypot, rate limit). |
| `lib/leads.ts` | Where leads go. Set `LEAD_WEBHOOK_URL` to forward each request as JSON (Zoho CRM, Delta iCRM, any webhook). |
| `components/signature/` | The interactive pieces: DeltaIQ chat, question library, plan finder (lead form), keyboard playground, auto-posting ledger, GSTR-2B match, approval relay, profit bridge, ecosystem orbit, time calculator, bahi-khata timeline. |
| `components/product-ui/` | Coded copies of iAccount screens (sample data). |
| `app/globals.css` | Brand tokens (Delta teal, night-teal "Intelligence mode", mint), utilities. |

## Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL for canonical links, sitemap and OG tags. Defaults to `https://iaccount.deltainfosoft.com` (to be confirmed). |
| `LEAD_WEBHOOK_URL` | Optional. Demo requests are POSTed here as JSON. Without it, requests are only logged on the server. |
| `ANTHROPIC_API_KEY` | Optional. When set, Claude reads each typed DeltaIQ question (better with unusual wording). Without it the built-in parser answers. Figures are calculated by `lib/deltaiq/answer.ts` either way. 20 questions per visitor per 10 minutes. |
| `DELTAIQ_AI` | Set to `off` to keep the built-in parser even when a key is set. |
| `DELTAIQ_MODEL` | Optional model override for the AI reader. Defaults to `claude-opus-5-5`. |

## Design notes

- **Brand:** colours taken from the iAccount logo: aqua `#52C0C2` (notes), teal `#1AABAB` (coins and "iAccount"), leaf green `#67AD4C` / `#4E9634` (folded note tips) and grey `#808080` ("Delta"). Inter for headings and body text. Logo files are in `public/brand/`.
- **Creative concept, "Money in Motion"** (from the iAccount mark: notes fanning out, ₹ and $ coins, and a person at the centre):
  - the mark flies out behind the DeltaIQ chat on `/ai`;
  - "insight coins" (`components/ui/coin.tsx`) carry small findings and number the steps;
  - the green folded tip of the notes is a tab on top of every key card (the `fold` utility in `globals.css`);
  - the sweeping curve of the person runs through the page backgrounds (`components/sections/motion-background.tsx`);
  - light sections for the product, a deep-teal "Intelligence mode" wherever DeltaIQ appears.
- **iAccount + AI content:** "Books by iAccount. Answers by AI." equation, a role-based question library that plays answers in the DeltaIQ chat (`components/signature/ask-library.tsx`) and the "What you can ask" topic grid on `/ai`.
- **Alt+K** opens the DeltaIQ demo on any page, just like in the product.
- **Plan finder** (`components/signature/plan-finder.tsx`, on Home and `/ai`): four questions (business, size, current software, priorities) give a plan from `content/plans.ts`, the modules to switch on, how Delta moves the data and DeltaIQ questions to try, then a short demo form. Leads arrive with `source: plan-finder` and the answers in `message`.
- **Heading pills** ("eyebrows") show an icon that matches their words, from `lib/eyebrow-icons.ts`; industry pages use the industry's own icon. Add a line there when you add a new eyebrow.
- **Navigation:** Home is the first tab; the current page or section is highlighted (`aria-current`).
- **Page frame, matched to deltainfosoft.com:** `Container` (`components/ui/primitives.tsx`) is `max-w-7xl` (1280px) with `px-4 sm:px-6 lg:px-8`; the header and top bar run full width with `px-4 sm:px-6`, like Delta's. Sections use `py-12 md:py-20` (48px on phones, 80px from tablets up). Section titles are 48px semibold Inter, the home headline 84px bold, as on Delta's site.
- **Home hero:** deep-teal, an 84px headline with a hand-drawn highlight, an "Ask DeltaIQ" bar that answers real questions from the dummy books (it opens the Alt+K drawer), and the product film below.
- **DeltaIQ is exact:** typed questions go through `lib/deltaiq` and every number is calculated, so it agrees with the Free demo to the rupee. Out-of-scope questions (stock, payroll, forecasts) get an honest "not in these books"; requests to create or delete get "I only read".
- **Films:** every frame is a pure function of time, which makes chapters, scrubbing and exact MP4 export possible. To re-export: `npm run build && npm start`, then open `/watch?render=1&film=product` (or `tour`) and capture frames with `window.__films.product.seek(ms)`; the script used is described in `docs/TODO-owner.md` item 23.
- All figures in demos come from one dummy dataset for an invented company, "Kesar Demo Industries" (`content/demo-data.ts`), and are labelled as dummy data.
- `<html>` and `<body>` carry `suppressHydrationWarning` because browser extensions (password managers, translators, Grammarly) add attributes to them before React loads, which shows up as an "Issue" in `next dev`.
- Every animation has a reduced-motion fallback. Demos below the fold mount when they scroll near (`components/lazy-demo.tsx`) to keep the first load light.

## Before launch

See [`docs/TODO-owner.md`](docs/TODO-owner.md) for decisions only Delta Infosoft can make (domain, pricing, lead destination, logo files, client logo permissions, legal text).

Research and the original brief: [`docs/01-analysis.md`](docs/01-analysis.md), [`docs/02-master-prompt.md`](docs/02-master-prompt.md).
