# Master Prompt: iAccount + AI Website (Next.js)

> **Note (Dec 2026):** iAccount has been renamed **GroNiq** (groniq.ai, "Accounts + AI"), and the site now calls the AI assistant **GroNiq AI**. This document is kept as written at the time.

> **How to use this file:** copy everything below the line into Claude Code, or any AI coding agent, opened in the folder where the website should live. The prompt is self-contained: it includes the brand, the real product facts, the creative direction, the tech stack, every page and the acceptance checks. Sections marked **TODO (owner)** need an answer from Delta Infosoft before launch; the agent must leave a visible placeholder for them, not invent an answer.
>
> Demo login credentials are deliberately **not** in this file. Give them to the agent in chat only if it needs to look at the live product.

---

## 1. Role and goal

You are a senior product designer and senior Next.js engineer building the marketing website for **iAccount**, the accounting and finance software made by **Delta Infosoft Pvt. Ltd.** (Ahmedabad, India, since 2010).

The website must sell one idea: **"iAccount + AI"**. iAccount is a complete, GST-ready accounting system for Indian businesses. Its built-in AI assistant, **DeltaIQ**, reads your live books and answers questions in plain language, with a link to the report behind every number.

The site must:
1. Feel like part of the Delta Infosoft brand (deltainfosoft.com), with the same colours, font and voice, but be clearly more creative and more modern than both the current Delta site and other Indian accounting software sites.
2. Show the real product. Every feature on the site must exist in the product (see section 3). Nothing may be invented.
3. Turn visitors (owners, CFOs, accountants of Indian SMEs and mid-size manufacturers, EPC contractors and traders) into demo bookings.
4. Score at least 95 on Lighthouse (mobile) for Performance, Accessibility, Best Practices and SEO.

---

## 2. Company facts (verified on deltainfosoft.com, Dec 2026)

Use these exactly. Do not round up or add new numbers.

| Fact | Value |
|---|---|
| Company | Delta Infosoft Pvt. Ltd. |
| Founded | 2010, Ahmedabad |
| Track record | 400+ projects · 250+ clients · 15+ years · 98% client retention |
| Products | iERP, iAccount, iCRM, MyTime (HR & payroll), Delta Inventory, Barcode & Gate module, Proniq, TrackoniQ, Vendor Portal |
| Partners | Zoho (implementation partner), Odoo (implementation partner), ClearTax (GST/tax filing), DoubleTick (WhatsApp) |
| Integrations mentioned on site | Tally, ClearTax, Zoho, biometric machines, WhatsApp |
| Training languages | English, Hindi, Gujarati |
| Client logos on current site | Waterman Industries, Duke Plasto Technique, Desire Energy Solutions, Rotodel Pumps, Grundfos, L&T (**TODO (owner):** confirm permission to use each logo on the iAccount site) |
| iAccount result on current site | "50% faster month-end closing with live GST reports" (before: "slow month-end closing across spreadsheets") |
| Testimonials on current site | Duke Plasto leadership; Waterman operations team; Gaurav Gupta, MD, Desire Energy Solutions (reuse their exact wording) |
| Phone | +91 79 4037 1010 |
| Email | info@deltainfosoft.com |
| WhatsApp | +91 84012 81010 |
| Offices | Ahmedabad HQ: A-701, Safal Profitaire, Opp. Ramada Hotel, Corporate Road, Satellite, Ahmedabad 380015 · Palanpur: Corporate House, 18, Ahmedabad–Palanpur Hwy, Laxmipura, Palanpur 385001 · Jaipur: 3rd Floor, Mahima Trinity Mall, Swej Farm Rd, Govindpuri, Jaipur 302019 |
| Social | facebook.com/deltainfosofterp · linkedin.com/company/delta-infosoft-pvt-ltd · x.com/delta_infosoft · instagram.com/delta_infosoft · youtube.com/@deltainfosoft7175 |

---

## 3. Product facts: what iAccount really does

Taken from the live product (Delta iERP 2.0, iAccount app, Dec 2026). This is the only source of truth for feature copy.

### 3.1 Accounts Dashboard
- KPI cards: **Cash & Bank**, **Customers owe you** (net of advances, overdue bar, unapplied receipts), **You owe suppliers**, **GST position**, **Sales** (YTD, before GST), **Expenses** (direct/indirect), **Gross profit**, **Net profit**. Every card has a "Details" link to the report behind it.
- **"Needs attention"** panel: the books check themselves and flag problems in plain language, with severity, e.g. *"The Balance Sheet does not tally — CRITICAL — 1 ledger with a balance is not on the sheet… Put it under a proper group."*
- Tabs: Overview · Cash & Bank · Receivables · Payables · Sales & Purchases · **Insights** · Alerts · Quick Access.
- **Insights**: Profit Bridge (sales → each expense head → net profit, "ties to the Profit & Loss to the paisa"), Expense Map, Concentration, Heatmaps, Books Activity.
- Month by Month, Where It Comes From & Goes, Year by Year, Margins charts (3M / 6M / 12M, chart or table).
- **Present** mode (boardroom view), Export to Excel, Actual ₹ figures.

### 3.2 DeltaIQ, the AI assistant (the "+ AI")
- Opens anywhere with **Alt+K**. Chat panel with suggested questions, chat history (Mine / Everyone), search across chats, new chat.
- Answers come **from the same reports the user can open**, "within your rights" (respects role permissions).
- **Read-only:** "It reads only — it never enters or changes anything."
- Every answer links to the source screen ("the screen link shows the same figures"), e.g. *Open Ledger Ageing*.
- Answers render as **summary figures + chart + table**, with **Copy** and **Excel** export.
- **Voice input** (microphone) and multi-turn chat.
- Real questions users asked in the demo, in English and Gujarati: "What is current outstanding?", "Bank balance", "Tell me the total stock available", "Which branch has the most overdue receivables?", "Mane bank balance janav" (Gujarati: tell me my bank balance), "Delta nu balance ko?" (Gujarati: tell me Delta's balance).
- Suggested question cards: *Money owed:* Which customers owe us the most, and how much is overdue? · *One party:* How much will we get from our biggest customer? · *Branches:* Which branch has the most overdue receivables? · *Sales:* How are sales trending month by month this year? · *Purchases:* Top 10 vendors by purchase this month · *Profit:* What is our profit so far this year?
- **TODO (owner):** confirm which languages DeltaIQ officially supports (English / Hindi / Gujarati / Hinglish), and whether the site may name the underlying AI model vendor. Until confirmed, say "Ask in your own words" and show the Gujarati example as a user question only.

### 3.3 Modules (19 in the app)
- **Accounting vouchers:** Opening Balances, Cash Receipt (F1), Cash Payment (F2), Bank Receipt (F3), Bank Payment (F10), Journal Voucher, Contra (F6).
- **Purchases:** Purchase Invoice, Expenses, Vehicles.
- **Payment Requisition with 4-level approval:** Team Leader → Taxation → Account HOD → Treasury. Separate Approvals inbox.
- **Sales:** Sales Invoice (GST invoices, bill-to/ship-to, e-way bill details, posted straight to the ledger, drafts/posted/cancelled, Excel import, linked flow Sales Order → Dispatch → Invoice), Deduction against Sales Invoice, Proforma Invoice, Customer Security Deposit.
- **Notes:** Credit Note, Debit Note. **Bill Settlement.**
- **Parties:** Vendors, Vendor Registrations, Customers. **Chart of Accounts.**
- **Fixed Assets:** Asset Categories, Pending Fixed Asset WIP, Fixed Asset Register.
- **Financial reports:** Balance Sheet (standard/classic, horizontal/vertical, as-on or monthly, cost-centre split), Profit & Loss, Trial Balance, Ledger Report, Bank Reconciliation, Ledger Ageing, Retention Ageing MIS, Cash Flow, Payment Cycle, MSME Supplier Payments, Ledger Audit, Customer Bills & Receipts, Customer Security Deposit Report.
- **GST returns:** GSTR-1, GSTR-3B, **GSTR-2B Reconciliation** (upload the JSON from the GST portal; it is matched against your purchase bills).
- **TDS:** TDS Report, TDS on Earlier Bills.
- **Books:** Daybook, Cash Book, Bank Book, Customer/Vendor/GL Ledger, Date-wise Cash & Bank Book, Statistics.
- **Voucher registers:** Bank/Cash Payment & Receipt, Sales, Purchase, **RCM**, Credit Note, Debit Note, Journal registers.
- **Audit Log** and **Ledger Audit**.
- Multi-company, multi-branch, cost centres, financial-year switch.

### 3.4 Keyboard-first
- Every screen has a 2-letter code (e.g. JV Journal Voucher, PV Purchase Invoice, BS Balance Sheet, TB Trial Balance, GT GSTR-1).
- Function keys for the most-used vouchers: **F1** Cash Receipt, **F2** Cash Payment, **F3** Bank Receipt, **F10** Bank Payment, **F6** Contra.
- Global **Find (F)**, **Calculator (C)**, **Help (H)**.

### 3.5 Report Center
- 160+ reports in one place: standard, ready-made and your own. Usage stats, favourites, recent.
- Design your own reports, share them, mail them, schedule them, publish them as links, export to Excel or PDF.
- **TODO (owner):** confirm the report count to quote (the demo shows 161: 135 standard, 22 ready-made, 4 custom).

### 3.6 Part of the Delta iERP ecosystem (works standalone or connected)
Configuration · Inventory (stock from requisition to receipt, live valuation) · **Vendor Portal** (suppliers self-register, each approval level scores them out of 100, approved vendors log in to see orders, dispatches, bills and payments) · **Gate** (material in/out by vehicle, visitors with photo, couriers; no goods receipt without a gate entry) · PPC (production planning & control) · Reports · CRM · Proniq (tenders, projects, WBS, billing) · MyTime (HR & payroll) · TrackoniQ (field attendance and sales tracking with selfie + location).

---

## 4. Brand and design system

### 4.1 Tokens taken from deltainfosoft.com (keep these)
| Token | Hex | Use |
|---|---|---|
| `brand-600` primary teal | `#177887` | Headlines accent, primary buttons, links |
| `brand-500` accent teal | `#21A6B9` | Gradients, icons, focus rings |
| `brand-900` deep teal | `#0E3A46` | Dark sections, footer accents |
| `brand-950` night teal (new) | `#062830` | Base of the "AI mode" dark sections |
| `mint-500` | `#34D399` (approx.) | End of the teal→mint gradient used on the word "Scale" in the Delta hero |
| `emerald-600` | `#059669` | Success, "in profit", positive Δ |
| `brand-50` / `brand-100` / `brand-200` | `#F0FAFA` / `#D5F5F8` / `#A1EBF2` | Tinted backgrounds, pills, highlights |
| `ink-900` | `#111827` | Headings |
| `ink-600` / `ink-500` | `#4B5563` / `#6B7280` | Body / muted text |
| `line` | `#E5E7EB` | Borders |
| `surface` | `#F9FAFB` | Alternate section background, footer |
| `rose-500` | `#F43F5E` | Critical alerts, negative Δ |
| WhatsApp | `#25D366` | Floating WhatsApp button only |

- **Font:** Inter (via `next/font`), same as the Delta site. Use `font-feature-settings: "tnum"` (tabular numbers) for every money figure. Add **JetBrains Mono** (or Geist Mono) only for keyboard shortcuts, voucher numbers and GSTINs.
- **Shapes:** large rounded cards (24px radius), pill buttons, uppercase letter-spaced "eyebrow" pills above section titles (as on the Delta site), soft teal glows, gradient pill CTA (`#177887 → #21A6B9`).
- **Money format:** always Indian grouping with `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`, e.g. ₹1,56,525.00. Never use Western grouping (₹156,525).
- **Logo:** Delta Infosoft logo (triangle mark + wordmark). **TODO (owner):** supply SVG logo files for Delta and for an iAccount product mark. Until then use a text placeholder, and do not hotlink images from deltainfosoft.com.

### 4.2 Creative direction: "The Living Ledger"
The site should look like Delta Infosoft but say something new. Three ideas carry the whole design:

1. **Δ means change.** In maths, delta (Δ) means "change". Use the triangle from the Delta logo as the site's motif: section dividers, list bullets, the loading spinner, and a small **"Δ chip"** next to figures that shows change (e.g. `Δ +18% vs last month`, green for up and rose for down). Tagline idea: *"Every change in your money, explained."*
2. **From bahi-khata to AI.** Indian businesses grew up with the red cloth-bound ledger (bahi-khata). The hero background is a faint ledger page: thin teal ruled lines with a red margin line. As the visitor scrolls, the ruled lines turn into a live digital grid, and then into the glowing AI panel. A short "From bahi-khata to DeltaIQ" timeline section tells this story in four steps: bahi-khata → desktop software & spreadsheets → iAccount live ledger → iAccount + DeltaIQ.
3. **Two modes: Ledger and Intelligence.**
   - **Ledger mode** (most of the site): white, Delta teal, clean product UI. Feels trustworthy and familiar.
   - **Intelligence mode** (every AI section): the page background smoothly morphs to night teal `#062830` with deep-teal panels, a mint/teal glow and a subtle dotted grid. Visitors should feel the moment the AI "switches on".

### 4.3 Show the product, not stock art
- Build the product UI in **code** (React components that copy the real iAccount screens: dashboard KPI cards with coloured left borders, the "Needs attention" panel, the DeltaIQ chat, the sales-invoice list). Code is sharper than screenshots, works in both modes and can be animated.
- Use a clearly fictional sample company with sample data in all mock UIs, labelled "Sample data". Never show real client names, GSTINs, emails or phone numbers inside mock UIs.
- **TODO (owner):** a 60–90 second product video, and real screenshots taken from a demo company with clean data, for the /features and /ai pages.
- No generic stock photos of people pointing at laptops. People photos only for real testimonials, the team and events.

### 4.4 Motion
- Use the `motion` library (formerly Framer Motion). Motion must explain something (data moving, a ledger balancing), never just decorate.
- Every animation must respect `prefers-reduced-motion` and show a finished static state instead.
- No layout shift: reserve space for every animated element.

---

## 5. Tech stack and engineering rules

- **Next.js** (latest stable, App Router, React Server Components) + **TypeScript** (strict).
- **Tailwind CSS v4** with the tokens above as CSS variables; **shadcn/ui** for primitives (Accordion, Tabs, Dialog, Sheet, NavigationMenu, Tooltip); **lucide-react** icons.
- **motion** for animation; optional **Lenis** for smooth scrolling, turned off when reduced motion is on.
- Charts in mock UIs: hand-made SVG or **Recharts**. Keep the bundle small.
- Content as typed data in `/content` (`site.ts`, `features.ts`, `industries.ts`, `faqs.ts`, `testimonials.ts`, `deltaiq-conversations.ts`, `shortcuts.ts`), so a non-developer can edit the copy. Blog and guides in **MDX**.
- Forms: **react-hook-form + zod**, submitted by a Server Action, with a honeypot field and rate limiting. **TODO (owner):** where leads go (email, Zoho CRM, Delta iCRM, WhatsApp via DoubleTick). Build an adapter so the destination is one config change.
- i18n-ready with **next-intl**: English at launch, with the structure ready for Hindi and Gujarati (`/hi`, `/gu`). **TODO (owner):** whether Hindi/Gujarati pages ship in v1.
- Analytics: GA4 / Google Tag Manager and Microsoft Clarity (both used on the Delta site today), loaded after consent with a cookie banner. Optional Tawk.to live chat, loaded lazily on interaction.
- Images with `next/image` (AVIF/WebP); fonts with `next/font`; no layout shift.
- SEO: Metadata API per page, `sitemap.ts`, `robots.ts`, canonical URLs, Open Graph images generated with `next/og` (teal brand template), JSON-LD for `Organization`, `SoftwareApplication` (category: BusinessApplication), `FAQPage`, `BreadcrumbList` and `LocalBusiness` for the three offices.
- Accessibility: WCAG 2.2 AA, full keyboard navigation, visible focus rings, alt text, 4.5:1 contrast (check teal-on-white text and mint-on-night text), ARIA for tabs and dialogs.
- Code quality: ESLint and Prettier clean, no TypeScript errors, `next build` passes, components small and reusable.

Suggested structure:
```
app/
  (marketing)/page.tsx            # Home
  (marketing)/ai/page.tsx
  (marketing)/features/page.tsx
  (marketing)/gst-tds/page.tsx
  (marketing)/industries/page.tsx
  (marketing)/industries/[slug]/page.tsx
  (marketing)/integrations/page.tsx
  (marketing)/switch-to-iaccount/page.tsx
  (marketing)/pricing/page.tsx
  (marketing)/customers/page.tsx
  (marketing)/demo/page.tsx
  (marketing)/about/page.tsx
  (marketing)/contact/page.tsx
  (marketing)/blog/[slug]/page.tsx
  (legal)/privacy, terms, cookies
  not-found.tsx
components/
  ui/            # shadcn
  layout/        # Header, MegaMenu, Footer, AnnouncementBar, WhatsAppButton, CookieBanner
  sections/      # Hero, LogoMarquee, StatsBand, FeatureBento, Testimonials, FAQ, CTABand…
  product-ui/    # coded copies of iAccount screens (KpiCard, NeedsAttention, InvoiceList…)
  signature/     # the interactive pieces in section 7
content/  lib/ (format-inr.ts, seo.ts, leads/)  public/brand/
```

---

## 6. Sitemap and navigation

**Header:** Delta logo + "iAccount" · Product ▾ (mega menu: Dashboard & Insights, Vouchers & Billing, GST & TDS, Reports Center, Approvals & Controls, Fixed Assets) · **AI** (badge "DeltaIQ") · Industries ▾ · Integrations · Pricing · Resources ▾ (Blog, Customers, Switch to iAccount) · **Sign in** (TODO (owner): app URL) · **Book a demo** (gradient pill).
A slim top bar (like the Delta site) with phone, email and one rotating announcement (e.g. the next expo, or "New: ask your books with DeltaIQ").

**Footer:** product links, industries, company (About, Careers, Blog, Case studies, Contact), legal, the three offices with addresses, phone/email/WhatsApp, social links, newsletter signup, "Part of Delta iERP" with links to the other Delta products on deltainfosoft.com, © Delta Infosoft Pvt. Ltd.

**Always on:** floating WhatsApp button (bottom-right, as on the Delta site) and floating **"Ask DeltaIQ · Alt+K"** pill (bottom-left, as in the real app), which opens the DeltaIQ demo drawer.

Pages:
1. `/` Home (section 8)
2. `/ai` DeltaIQ: the AI story in depth
3. `/features`: all modules with anchors
4. `/gst-tds`: GST & TDS compliance (GSTR-1, 3B, 2B reconciliation, e-invoice / e-way bill, TDS, RCM, MSME payments). High SEO value.
5. `/industries` and `/industries/[slug]`: Manufacturing & Engineering, Pump industry, Construction & EPC (retention ageing, security deposits, deductions against invoices), Trading & Distribution, Cold storage & Solar, Education. Each page: pains, the iAccount features that solve them, one testimonial and a CTA.
6. `/integrations`: the iERP ecosystem orbit plus Tally, ClearTax, Zoho, WhatsApp (DoubleTick), biometric.
7. `/switch-to-iaccount`: moving from Tally / Excel / old software: data migration (masters, ledgers, opening balances), training in English, Hindi and Gujarati, a timeline, an FAQ. Be factual and respectful about other products; never attack them.
8. `/pricing`: **TODO (owner):** public plans or quote-based? Until decided, show "Pricing tailored to your business" with what is included (implementation, migration, training, AMC support), a short form and FAQs. Do not invent prices.
9. `/customers`: case studies, before/after table, video testimonials (YouTube facade, loaded on click).
10. `/demo`: book-a-demo form (name, company, phone, email, city, industry, team size, current software, preferred language for the demo), plus what happens next in 3 steps.
11. `/about`, `/contact` (map, offices, form), `/blog`, legal pages.
12. **404:** *"This page doesn't tally."* A tiny balance-sheet visual with Dr ≠ Cr, and a button "Bring it back to balance" that goes home.

---

## 7. Signature interactions (what makes this site different)

Build these as self-contained components in `components/signature/`. Each needs a static fallback for reduced motion and must work on mobile.

1. **Ask DeltaIQ (hero).** A coded copy of the real DeltaIQ panel. It cycles through scripted questions: the visitor sees the question being typed (some in English, one in Gujarati, e.g. "Mane bank balance janav"), a short "reading your books…" state, then an answer card with figures, a small chart, a table, and a **source chip** ("Open Ledger Ageing ↗"). Visitors can click any suggested question to play its answer. A microphone icon pulses to hint at voice. Footer line, like in the app: "Reads only · within your rights · every answer links to its report." All answers are scripted from `content/deltaiq-conversations.ts`, using sample data. No live AI calls in v1.
2. **Alt+K everywhere.** Pressing Alt+K (or clicking the floating pill) on any page opens the same DeltaIQ demo as a side drawer, exactly as in the product. Esc closes it. Show the shortcut hint in the pill.
3. **Keyboard playground.** A row of 3D keycaps: F1 Cash Receipt · F2 Cash Payment · F3 Bank Receipt · F10 Bank Payment · F6 Contra · JV Journal. Pressing a real key (on desktop) or tapping a keycap shows the matching voucher screen sliding in. Headline: *"Built for people who never touch the mouse."*
4. **Watch a sale post itself (double entry).** Scroll-driven: a sales invoice card breaks into ledger postings (Dr Customer · Cr Sales · Cr Output GST), the lines fly into the Trial Balance, and the Profit & Loss and Balance Sheet figures tick up. Ends with a ✓ "Debit = Credit. Tallied to the paisa."
5. **Books that check themselves.** A balance-scale icon tilts while "Needs attention" alert cards slide in (Balance Sheet does not tally · ₹ unapplied receipts · invoices waiting for an e-way bill · overdue receivables). Clicking "Fix" on each card levels the scale. This shows the product's built-in checks.
6. **GSTR-2B match.** Two columns: "GST portal (GSTR-2B)" and "Your purchase bills". Lines animate between matching invoices; chips mark Matched / Amount differs / Missing in books / Missing in 2B. Caption: "Upload the JSON from the GST portal. iAccount does the matching."
7. **Approval relay.** A payment requisition card travels through four avatars: Team Leader → Taxation → Account HOD → Treasury, each stamping ✓. Explains controls without a word of jargon.
8. **Profit Bridge.** A waterfall chart that builds bar by bar on scroll: Sales → cost heads → Gross profit → expense heads → Net profit, like the product's Insights tab.
9. **Ecosystem orbit.** iAccount at the centre; Inventory, Vendor Portal, Gate, PPC, CRM, Proniq, MyTime, TrackoniQ and Reports orbit around it; partners (ClearTax, Zoho, Tally, WhatsApp) on an outer ring. Hover or tap shows one line about how data flows into the books. On mobile it becomes a stacked list. Pair it with the flow diagram from the real iERP login screen: **Purchase** (Indent → Purchase Order → Goods Receipt (GRN, stock in) → Purchase Invoice) and **Sales** (Sales Order → Dispatch Slip (stock out) → Sales Invoice), both flowing into **Accounts** (ledgers, registers and financial reports), with the product's own line: *"Orders, receipts and invoices share the same items, parties and ledgers, so the bill matches what the store received."*
10. **Month-end time calculator.** Sliders for vouchers per month, number of accounts staff and days to close the month. Shows estimated hours saved, with the assumption printed under the result. **TODO (owner):** confirm the assumption; default to the published "50% faster month-end closing" and label it as an estimate.

---

## 8. Home page, section by section

Write the copy in short, plain sentences, the way a smart accountant talks: no buzzwords ("revolutionary", "synergy", "next-gen"), no technical infrastructure talk (latency, Kafka, microservices). Benefits first, then the feature that delivers them.

1. **Top bar and header** (section 6).
2. **Hero (Ledger mode, ruled-ledger background).**
   - Eyebrow pill: `iACCOUNT + AI`
   - H1 options (pick one; the first is recommended):
     - **"Your accounts. Now with answers."**
     - "Accounting that answers back."
     - "Ask your books anything."
   - Sub: "iAccount is Delta Infosoft's GST-ready accounting software for Indian businesses. Its built-in AI, DeltaIQ, reads your live books and answers in plain words, with a link to the report behind every number."
   - CTAs: **Book a free demo** (primary) · **See DeltaIQ in action** (secondary, scrolls to section 5).
   - Right side: signature #1, Ask DeltaIQ.
   - Under the hero: stats band (400+ projects · 250+ clients · 15+ years · 98% retention), with numbers counting up in Indian format.
3. **Logo marquee:** "Businesses running on Delta Infosoft software" (approved logos only).
4. **From bahi-khata to DeltaIQ:** the four-step timeline (section 4.2), ending on "Where are you today?"
5. **Intelligence mode: "Meet DeltaIQ."** The background morphs to night teal. Three proof points with icons: *Asks in your words* (typed or spoken) · *Reads only, within your rights* (it can never change an entry, and it only sees what your role can see) · *Shows its work* (every answer links to the report behind it). Then a grid of the six suggested-question cards; clicking one plays it in a large chat panel. Link to `/ai`.
6. **Books that check themselves** (signature #5), still in Intelligence mode, then morph back to Ledger mode.
7. **Product tour (bento grid, Ledger mode):** Dashboard & Insights (KPI cards) · Vouchers & billing (invoice list with Draft/Posted chips and e-way status) · GST & TDS · Report Center (160+ reports, schedule, share as link, Excel/PDF) · Approvals (4 levels) · Fixed assets · Multi-company & cost centres · Audit log. Each tile is a small coded UI with one line of copy and a "Learn more" link.
8. **Watch a sale post itself** (signature #4).
9. **Keyboard playground** (signature #3).
10. **GST strip:** GSTR-1 · GSTR-3B · GSTR-2B reconciliation (signature #6) · e-invoice & e-way bill · TDS · RCM register · MSME supplier payments. CTA to `/gst-tds`.
11. **Profit Bridge** (signature #8): "See how every rupee of sales becomes profit."
12. **Ecosystem orbit** (signature #9): "Works alone. Even better with Delta iERP."
13. **Industries:** six cards with an industry-specific line each (e.g. Construction & EPC: "Retention ageing, security deposits and deductions against invoices, built in.").
14. **Results:** the before/after line for iAccount (50% faster month-end close) plus the testimonials, as a carousel with photo, name, role and company logo.
15. **How we get you live:** Needs assessment → Data migration → Integration → Training (English, Hindi, Gujarati) → AMC support, by the same Ahmedabad team that builds the software. Highlight: "Direct engineering support, no middlemen."
16. **Time calculator** (signature #10).
17. **FAQ** (accordion + FAQPage JSON-LD). Write 8–10 questions specific to iAccount (not iERP): Can iAccount be used without iERP? · Is it GST, e-invoice and e-way bill ready? · Can we move from Tally or Excel? · Can DeltaIQ change my data? (No, it only reads.) · Who can see what in DeltaIQ? (Only what their role allows.) · Which languages can I ask in? (TODO (owner)) · Cloud or on-premise? (TODO (owner)) · How long does implementation take? (TODO (owner)) · What support do we get after go-live?
18. **Final CTA band (Intelligence mode):** "See your own numbers answer back." Book a demo form (short: name, phone, company) + WhatsApp button + phone number.
19. **Footer.**

---

## 9. Other pages, briefly

- **/ai:** long-form story of DeltaIQ. A large interactive chat; a "How it works" diagram (Your question → DeltaIQ picks the right report → reads only what your role allows → answer + chart + link); a trust & safety section (read-only, role-based, the link to its source, chat history visible to admins, "AI can be wrong, so the link shows the same figures"); question gallery grouped by role (Owner, CFO, Accountant, Sales head); FAQ.
- **/features:** sticky side navigation; one block per module group from section 3.3 with a coded UI, 3 bullets and the keyboard shortcut chip.
- **/gst-tds:** compliance calendar graphic (illustrative only; do not hard-code due dates unless the owner supplies them), the GSTR-2B match demo, e-invoice/e-way flow, TDS reports, RCM register, MSME payments, ClearTax partnership.
- **/industries/[slug]:** generated from `content/industries.ts`.
- **/switch-to-iaccount:** migration checklist (what we move: masters, ledgers, opening balances, open bills), a 4-week sample timeline (TODO (owner): real duration), a side-by-side of "what changes for your accountant" (shortcuts, screens), FAQ.
- **/customers:** case study cards and video testimonials.

---

## 10. Copy and content rules (important)

1. Never invent numbers, prices, client names, certifications, awards, security claims or features. If something is missing, show a clearly marked placeholder `[TODO: …]` and add it to `docs/TODO-owner.md`.
2. Use the product's own plain-language style (it already writes like this: "Customers owe you", "You owe suppliers", "the bottom line"). Match it.
3. Talk to Indian business owners and accountants: GST, TDS, e-way bill, GSTIN, lakh/crore formatting and "₹" are normal; explain AI simply.
4. Be respectful to other software. Comparisons are factual and about features, never insulting.
5. Do not copy text, images or layouts from other companies' websites. Any comparison or reference must be original work.
6. All demo data is fictional and labelled "Sample data".

---

## 11. Build plan and acceptance checks

Work in phases. After each phase run `npm run lint`, `npm run build` and a Lighthouse check, take screenshots at 375px, 768px and 1440px, and fix problems before moving on.

1. **Foundation:** project setup, design tokens, fonts, Header (with mega menu and mobile sheet), Footer, top bar, WhatsApp button, SEO helpers, `format-inr.ts`, cookie banner.
2. **Home page, static:** all sections with final copy and coded product UIs, no animation yet.
3. **Signature interactions:** 1 and 2 first (Ask DeltaIQ + Alt+K), then 4, 5, 3, 6, 7, 8, 9, 10. Each with a reduced-motion fallback.
4. **Inner pages:** /ai, /features, /gst-tds, /industries, /integrations, /switch-to-iaccount, /pricing, /customers, /demo, /about, /contact, legal, 404.
5. **Forms, analytics, i18n scaffolding, JSON-LD, sitemap, OG images.**
6. **QA:** Lighthouse ≥ 95 on mobile for the home page and /ai; no console errors; CLS < 0.1; LCP < 2.5s; keyboard-only walkthrough of every page; screen-reader labels on all interactive pieces; works in the latest Chrome, Safari, Firefox and Edge, and on a mid-range Android phone.

**Done means:** every page in section 6 exists and builds; all copy follows section 10; every TODO is listed in `docs/TODO-owner.md`; a `README.md` explains how to run, edit content and deploy.

---

## 12. Questions for Delta Infosoft (collect answers before launch)

1. Product name on the site: "iAccount", "Delta iAccount" or "iAccount AI"? Market the AI as "DeltaIQ"?
2. Domain and hosting (a new domain, or iaccount.deltainfosoft.com?). Vercel, or Delta's own server (then add a Dockerfile)?
3. Pricing: public plans or quote-only? Can iAccount be bought on its own, without iERP? Cloud, on-premise, or both?
4. DeltaIQ: officially supported languages; can we name the AI model vendor; is voice input available to all customers?
5. Permission to show each client logo and testimonial.
6. Where should demo requests go (email, Zoho CRM, iCRM, WhatsApp)?
7. Product video and clean-data screenshots.
8. Should the Hindi and Gujarati versions be part of v1?
9. Sign-in URL for existing customers.
10. Typical implementation time, and the assumption behind the time calculator.
