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
| `content/` | **All copy and facts.** `site.ts` (company facts, contact, offices, stats, testimonials), `features.ts`, `industries.ts`, `faqs.ts`, `deltaiq.ts` (scripted DeltaIQ answers), `nav.ts`. Edit text here, not in components. |
| `content/demo-data.ts` | **Dummy data** for the invented "Kesar Demo Industries": customers, suppliers, banks, monthly figures, GST, invoices. Every demo and the Free demo read from it, and the totals add up. Nothing here comes from a real company or from the iERP demo app. |
| `app/free-demo/`, `components/free-demo/` | The **Free demo**: a clickable iAccount dashboard (dashboard, invoices, receivables, payables, cash & bank, GST, reports), period/branch filters, a GST invoice form (CGST+SGST or IGST), a guided tour and DeltaIQ. Runs in the browser; nothing is saved. |
| `app/` | Pages: `/`, `/ai`, `/features`, `/gst-tds`, `/industries` (+ 6 industry pages), `/integrations`, `/switch-to-iaccount`, `/pricing`, `/customers`, `/demo`, `/about`, `/contact`, `/privacy`, `/terms`, the 404 page, `sitemap.xml`, `robots.txt`, OG image and icon. |
| `app/actions/lead.ts` | Demo request form handler (validation, honeypot, rate limit). |
| `lib/leads.ts` | Where leads go. Set `LEAD_WEBHOOK_URL` to forward each request as JSON (Zoho CRM, Delta iCRM, any webhook). |
| `components/signature/` | The interactive pieces: DeltaIQ chat, question library, "seven clicks or one question", keyboard playground, auto-posting ledger, GSTR-2B match, approval relay, profit bridge, ecosystem orbit, time calculator, bahi-khata timeline. |
| `components/product-ui/` | Coded copies of iAccount screens (sample data). |
| `app/globals.css` | Brand tokens (Delta teal, night-teal "Intelligence mode", mint), utilities. |

## Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL for canonical links, sitemap and OG tags. Defaults to `https://iaccount.deltainfosoft.com` (to be confirmed). |
| `LEAD_WEBHOOK_URL` | Optional. Demo requests are POSTed here as JSON. Without it, requests are only logged on the server. |

## Design notes

- **Brand:** colours taken from the iAccount logo: aqua `#52C0C2` (notes), teal `#1AABAB` (coins and "iAccount"), leaf green `#67AD4C` / `#4E9634` (folded note tips) and grey `#808080` ("Delta"). Inter for headings and body text. Logo files are in `public/brand/`.
- **Creative concept, "Money in Motion"** (from the iAccount mark: notes fanning out, ₹ and $ coins, and a person at the centre):
  - the mark flies out behind the DeltaIQ chat in the hero;
  - "insight coins" (`components/ui/coin.tsx`) carry small findings and number the steps;
  - the green folded tip of the notes is a tab on top of every key card (the `fold` utility in `globals.css`);
  - the sweeping curve of the person runs through the page backgrounds (`components/sections/motion-background.tsx`);
  - light sections for the product, a deep-teal "Intelligence mode" wherever DeltaIQ appears.
- **iAccount + AI content:** "Books by iAccount. Answers by AI." equation, a role-based question library that plays answers in the DeltaIQ chat (`components/signature/ask-library.tsx`), "Seven clicks, or one question" (`components/signature/clicks-vs-question.tsx`) and the "What you can ask" topic grid on `/ai`.
- **Alt+K** opens the DeltaIQ demo on any page, just like in the product.
- **Page frame:** one frame for the whole site, nearly edge to edge. `Container` (`components/ui/primitives.tsx`), the header, top bar and mega menu all use `max-w-480` (1920px cap) with slim gutters `px-4 sm:px-6 lg:px-8 xl:px-10`. Sections use `py-12 sm:py-16 lg:py-20` at most; keep new sections in that range.
- All figures in demos come from one dummy dataset for an invented company, "Kesar Demo Industries" (`content/demo-data.ts`), and are labelled as dummy data.
- `<html>` and `<body>` carry `suppressHydrationWarning` because browser extensions (password managers, translators, Grammarly) add attributes to them before React loads, which shows up as an "Issue" in `next dev`.
- Every animation has a reduced-motion fallback. Demos below the fold mount when they scroll near (`components/lazy-demo.tsx`) to keep the first load light.

## Before launch

See [`docs/TODO-owner.md`](docs/TODO-owner.md) for decisions only Delta Infosoft can make (domain, pricing, lead destination, logo files, client logo permissions, legal text).

Research and the original brief: [`docs/01-analysis.md`](docs/01-analysis.md), [`docs/02-master-prompt.md`](docs/02-master-prompt.md).
