# Decisions needed from Delta Infosoft before launch

The site is complete and builds, but these points need an owner's answer. Each one has a safe default today.

| # | Item | Where | Today's default |
|---|---|---|---|
| 1 | **Production domain** | `NEXT_PUBLIC_SITE_URL` / `content/site.ts` | `https://iaccount.deltainfosoft.com` |
| 2 | **Where demo requests go** (email, Zoho CRM, Delta iCRM, WhatsApp) | `LEAD_WEBHOOK_URL`, `lib/leads.ts` | Logged on the server only, **not delivered**. Set this before launch. |
| 3 | **Customer sign-in URL** | `content/site.ts` → `signInUrl` | Hidden ("Sign in" link not shown) |
| 4 | **Pricing**: public plans or quote-only? | `app/pricing/page.tsx` | Quote-based, no prices shown |
| 5 | **Logo files**: SVG versions would be sharper | `public/brand/` | ✅ Real iAccount mark, wordmark and Delta Infosoft logo in use (PNG/WebP from the files you sent) |
| 6 | **Client names/logos**: permission to show Waterman, Duke Plasto, Desire Energy, Rotodel, Grundfos, L&T | `content/site.ts` → `clients` | Shown as text names, taken from deltainfosoft.com |
| 7 | **Testimonials**: OK to reuse on this site? | `content/site.ts` → `testimonials` | Reused word-for-word from deltainfosoft.com |
| 8 | **DeltaIQ languages**: officially English / Hindi / Gujarati? | `app/page.tsx`, `content/faqs.ts` | Says "in your own words" and shows one Gujarati question |
| 9 | **AI vendor**: may the site name the model behind DeltaIQ? | `app/ai/page.tsx` | Not named |
| 10 | **Deployment**: cloud, on-premise or both? | FAQ | Not stated |
| 11 | **Implementation time** | `app/switch-to-iaccount/page.tsx` | "Delta gives you a timeline after the needs assessment" |
| 12 | **Time calculator assumption** (50% faster close) | `components/signature/time-calculator.tsx` | Uses the published "50% faster month-end closing", labelled as an estimate |
| 13 | **Report count** to quote | `content/features.ts` | "160+" (the demo shows 161) |
| 14 | **Privacy policy and terms** | `app/privacy`, `app/terms` | Short drafts marked "for review" |
| 15 | **Product video / real screenshots** from a clean demo company | `/features`, `/ai` | Coded UI copies with sample data |
| 16 | **Analytics** (GA4 / Clarity) and cookie consent | `app/layout.tsx` | None loaded |
| 17 | **Hindi / Gujarati pages** in v1? | — | English only; all copy lives in `content/` for easy translation |
| 18 | **Is DeltaIQ included in every iAccount plan?** | `app/pricing/page.tsx` | Listed as included in the iAccount plan |
| 19 | **DeltaIQ topics**: confirm it can answer about each topic on `/ai` (incl. stock via Delta Inventory) | `components/sections/ai-blocks.tsx` | Nine topics, each mapped to iAccount reports |
| 20 | **Hero coin "Asked in Gujarati"** and the Gujarati/Hindi sample questions (depends on item 8) | `components/sections/hero-art.tsx`, `content/deltaiq.ts` | Shown |
| 21 | **Free demo**: happy with "Kesar Demo Industries" as the dummy company, and with the figures in `content/demo-data.ts`? | `content/demo-data.ts` | Invented; totals checked |
| 22 | **"Avg. days to get paid: 48"** in the Free demo is dummy | `components/free-demo/views.tsx` | Dummy |
