# Decisions needed from Delta Infosoft before launch

The site is complete and builds, but these points need an owner's answer. Each one has a safe default today.

| # | Item | Where | Today's default |
|---|---|---|---|
| 1 | **Production domain** | `NEXT_PUBLIC_SITE_URL` / `content/site.ts` | ✅ `https://groniq.ai` |
| 2 | **Where demo requests go** (email, Zoho CRM, Delta iCRM, WhatsApp) | `LEAD_WEBHOOK_URL`, `lib/leads.ts` | Logged on the server only, **not delivered**. Set this before launch. |
| 3 | **Customer sign-in URL** | `content/site.ts` → `signInUrl` | Hidden ("Sign in" link not shown) |
| 4 | **Pricing**: public plans or quote-only? | `app/pricing/page.tsx` | Quote-based, no prices shown |
| 5 | **Logo files**: an SVG (or a 2000px PNG) of the GroNiq logo would be sharper | `public/brand/` | GroNiq mark and wordmark cut from the 512px PNG you sent (background removed). Fine up to about 100px; larger uses need a bigger file |
| 6 | **Client names/logos** | `content/site.ts` → `builtFor` | Removed (dummy-data-only rule). The strip shows kinds of business instead. Add real names only with each client's written permission. |
| 7 | **Testimonials and case results** | — | Removed, with the Customers page (team feedback). Send 2–3 real customer stories with written permission to add a Customer stories page. all labelled. Swap in real ones only with permission. |
| 8 | **GroNiq AI languages**: officially English / Hindi / Gujarati? | `app/page.tsx`, `content/faqs.ts` | Says "in your own words" and shows one Gujarati question |
| 9 | **AI vendor**: may the site name the model behind GroNiq AI? | `app/ai/page.tsx` | Not named |
| 10 | **Deployment**: cloud, on-premise or both? | FAQ | Not stated |
| 11 | **Implementation time** | `app/switch-to-groniq/page.tsx` | "Delta gives you a timeline after the needs assessment" |
| 12 | **Time calculator assumption** (50% faster close) | `components/signature/time-calculator.tsx` (now on Pricing) | Illustrative 50%, labelled as an estimate |
| 13 | **Report count** to quote | `content/features.ts` | "160+" (the demo shows 161) |
| 14 | **Privacy policy and terms** | `app/privacy`, `app/terms` | Short drafts marked "for review" |
| 15 | **Product video / real screenshots** from a clean demo company | `/features`, `/ai`, `/watch` | Coded UI copies and two motion-graphic films, all on dummy data |
| 16 | **Analytics** (GA4 / Clarity) and cookie consent | `app/layout.tsx` | None loaded |
| 17 | **Hindi / Gujarati pages** in v1? | — | English only; all copy lives in `content/` for easy translation |
| 18 | **Is GroNiq AI included in every GroNiq plan?** | `app/pricing/page.tsx` | Listed as included in the GroNiq plan |
| 19 | **GroNiq AI topics**: confirm it can answer about each topic on `/ai` (incl. stock via Delta Inventory) | `components/sections/ai-blocks.tsx` | Nine topics, each mapped to GroNiq reports |
| 20 | **Hero coin "Asked in Gujarati"** and the Gujarati/Hindi sample questions (depends on item 8) | `components/sections/hero-art.tsx`, `content/deltaiq.ts` | Shown |
| 21 | **Sample demo**: happy with "Kesar Demo Industries" as the dummy company, and with the figures in `content/demo-data.ts`? | `content/demo-data.ts` | Invented; totals checked |
| 22 | **"Avg. days to get paid: 48"** in the Sample demo is dummy | `components/free-demo/views.tsx` | Dummy |
| 23 | **Films**: happy with the product film and tour guide wording and pacing? Voice-over or music? | `components/film/`, `public/videos/` | Silent, with on-screen captions. MP4s exported at 1080p, 30 fps, by seeking each frame in `/watch?render=1&film=…` and piping screenshots to ffmpeg (H.264) |
| 24 | **Real AI for GroNiq AI on the website**: turn on Claude for question reading? It costs per question | `ANTHROPIC_API_KEY`, `lib/deltaiq/ai.ts` | Off (no key). The built-in parser answers; figures are exact either way |
| 25 | **Company stats** (400+ projects, 250+ businesses, 15+ years, 98% retention) and office addresses are Delta's own published facts, kept as they are. Client names, testimonials and client results were removed under the dummy-data-only rule | `content/site.ts` | Delta's own facts shown; no third-party data |
| 26 | **Plan finder rules**: which plan to suggest for which business and size | `components/signature/plan-finder.tsx` → `recommend()` | 6+ branches in manufacturing, pump or EPC → Complete Delta iERP; stock as a priority, or a multi-branch manufacturer/trader → GroNiq + Operations; else GroNiq |
| 27 | **Name of the AI assistant**: the site calls it "GroNiq AI" (earlier "DeltaIQ") | `content/site.ts` → `aiName`, and the copy | "GroNiq AI". If the product keeps "DeltaIQ", say so and we switch the wording back |
| 28 | **Spelling of the name**: the logo reads "GroNiq" (capital N) | everywhere | "GroNiq" in text, groniq.ai for the domain |
| 29 | **Contact email on groniq.ai** | `content/site.ts` → `email` | Still info@deltainfosoft.com |
| 30 | **Plan prices** (team feedback: the plans should look different). Will Delta publish prices or "starting at" prices? Add them as `price` in `content/plans.ts` and the pricing cards show "From ₹…" | `content/plans.ts`, `app/pricing/page.tsx` | Each plan has its own headline, colour, best-for chips and list; price shows "Custom quote" until set |
| 31 | **Typical switching time from Tally or Excel** ("most businesses go live in X–Y weeks") | `components/sections/switch-section.tsx`, `content/faqs.ts` | "A written timeline after the needs study" until Delta gives a figure |
| 32 | **Mobile app and WhatsApp bot**: which screens the GroNiq app has (Android, iOS or mobile web), and what the WhatsApp bot can do and is called | `components/sections/mobile-experience.tsx` | Home section shows four illustrative screens on dummy data (Overview, Parties, Party details, WhatsApp bot). Adjust the screens and the four points to match what Delta offers |
| 33 | **/mobile page**: rebuilt from the team's Figma "Summary" screen (Sales.. Debit Note tiles, quick access). Figures other than sales, receivables, purchase, payables, bank and cash are illustrative. Send the other app screens to add them | `components/sections/app-summary-phone.tsx`, `app/mobile/page.tsx` | Dummy data |
| 34 | **Industry hero cards and pictures**: each industry page shows an illustrated scene with three floating cards (e.g. "GRN matched to the purchase bill"). Is the wording right, and do you want a designer's illustrations instead of the code-drawn ones? | `content/industries.ts` → `heroCards`, `components/industry/industry-scene.tsx` | Drafted by us from the existing solves; please correct wording, especially Pump Manufacturing, Construction & EPC and Cold Storage & Solar |
