# iAccount + AI Website: Research and Analysis

> **Note (Dec 2026):** iAccount has been renamed **GroNiq** (groniq.ai, "Accounts + AI"), and the site now calls the AI assistant **GroNiq AI**. This document is kept as written at the time.

*Researched 14 Dec 2026 from deltainfosoft.com, the live iAccount demo (Delta iERP 2.0) and seven competitor websites.*

## 1. deltainfosoft.com (brand to follow)

**What it is:** a modern Next.js site with a white, clean SaaS look, Delta teal colours and the Inter font. The homepage headline is "AI-Integrated ERP Software Company in India to Automate & Scale Your Business".

**Brand style to keep**
- Colours (read from the live CSS): primary teal `#177887`, accent teal `#21A6B9`, deep teal `#0E3A46`, light teal tints `#F0FAFA` / `#D5F5F8` / `#A1EBF2`, a teal-to-mint gradient on key words, emerald `#059669` for success, ink `#111827`, grey text `#4B5563`.
- Font: Inter everywhere (84px bold H1, 48px semi-bold H2).
- Pieces: uppercase letter-spaced "eyebrow" pills above titles, large rounded white cards, teal gradient pill buttons ("GET IN TOUCH", "Explore Platform"), floating dashboard cards in the hero ("AI SYNCED 100%", "+40% Gain", "5,000+ Hrs"), a slim top bar with phone and email, a floating WhatsApp button, a mega-menu for expos and products.
- Voice: confident, B2B, "Exponential growth partner".

**Facts to reuse:** since 2010 in Ahmedabad; 400+ projects, 250+ clients, 15+ years, 98% retention; offices in Ahmedabad, Palanpur and Jaipur; Zoho, Odoo, ClearTax and DoubleTick partners; client logos (Waterman, Duke Plasto, Desire Energy, Rotodel, Grundfos, L&T); video testimonials; training in English, Hindi and Gujarati.

**Current iAccount page (/solutions/iaccount): what's weak**
1. Much of it is copied from iERP: "Who Can Use Delta iERP?", the iERP comparison table, the iERP FAQs and "See Delta iERP Live". There is little that is specific to accounting.
2. A "System Architecture" block (Kafka, Redis, <25ms latency, TLS 1.3) speaks to developers, not to owners or accountants.
3. **DeltaIQ isn't mentioned anywhere**, even though the AI assistant already exists in the product. This is the biggest missed opportunity.
4. It doesn't show the real iAccount UI, which looks much better than the generic images on the page.
5. Nothing on keyboard shortcuts, GSTR-2B reconciliation, the 4-level approvals, the Report Center or the "Needs attention" checks.
6. No pricing signal, no migration story from Tally/Excel, no dedicated GST page for search.

## 2. The real product: iAccount in Delta iERP 2.0 (demo.ierp.in)

After login there are 11 apps: Configuration, Inventory, **iAccount (19 modules)**, Vendor Portal, Gate, PPC, Reports, CRM, Proniq, MyTime and TrackoniQ. The UI is modern and clean, green/teal, with Inter, colour-coded KPI cards and keyboard hints everywhere.

**Standout things the website should sell:**

| Feature | Why it sells |
|---|---|
| **DeltaIQ AI assistant** (Alt+K) | Ask in your own words, or by voice. Answers come with figures, a chart, a table and a link to the source report, with Copy and Excel buttons. It is **read-only** and **respects role rights**. Users already ask in Gujarati ("Mane bank balance janav"). |
| **"Needs attention" panel** | The books check themselves, e.g. "The Balance Sheet does not tally — CRITICAL", with a plain-language fix. |
| **Accounts Dashboard** | Cash & Bank, Customers owe you, You owe suppliers, GST position, Sales, Expenses, Gross and Net profit. Present mode for meetings. |
| **Insights** | Profit Bridge ("ties to the P&L to the paisa"), Expense Map, Concentration, Heatmaps, Books Activity. |
| **Keyboard-first** | F1 Cash Receipt, F2 Cash Payment, F3 Bank Receipt, F10 Bank Payment, F6 Contra, 2-letter codes for every screen, Find/Calculator/Help keys. Familiar for Tally users. |
| **GST & TDS** | GSTR-1, GSTR-3B, GSTR-2B reconciliation (upload the portal JSON, auto-match to purchase bills), e-way bill on invoices, RCM register, TDS reports, MSME supplier payments. |
| **4-level payment approvals** | Team Leader → Taxation → Account HOD → Treasury. |
| **Report Center** | 161 reports: standard, ready-made and custom. Share as a link, schedule, mail, export to Excel or PDF. |
| **Industry depth** | Retention ageing, customer security deposits, deductions against invoices (construction/EPC), fixed asset WIP, cost centres, multi-company and multi-branch. |
| **Ecosystem** | Works with Inventory, Vendor Portal (vendor scoring out of 100), Gate, PPC, CRM, Proniq, MyTime and TrackoniQ. |

**Note for marketing screenshots:** the demo company currently shows a Balance Sheet that does not tally, plus real-looking names and contact details. Use coded mock UIs with fictional sample data, or set up a clean demo company before taking screenshots.

## 3. Competitor websites

Seven sites were checked. Five loaded: Tally, Zoho Books (India), Xero, Vyapar and Busy. QuickBooks India returned a 502 error; Intuit closed QuickBooks Online in India in 2023. Marg failed with a TLS error.

| Site | Hero | AI story | Pricing | Standout idea | Weakness |
|---|---|---|---|---|---|
| **Tally (TallyPrime)** | Carousel: "A NEW IRA OF Thoughtful Intelligence"; "Everything your business needs. All in TallyPrime." | **TallyIra**: AI document processing ("80% of manual data entry saved"); principles such as "nothing posts without your approval" | ₹750/month to ₹22,500 lifetime, AI sold per page | Product screens rebuilt in HTML with clickable hotspots; sticky feature tabs | The carousel buries the message; dense footer |
| **Zoho Books IN** | "AI-powered accounting software for Indian businesses" | Zia: "ask questions in plain English", agentic AI, but only one card and no demo | ₹749–₹7,999/org/month, free plan, monthly/yearly toggle | Bento grid where each card has a small animated UI scene; a "Demo organization" sandbox | AI is claimed but never shown working |
| **Xero** | "Know your numbers. Control your cash flow." | JAX ("Just Ask Xero") shown as a static chat mockup: question → thinking → chart | Big discounts, "Usually $27 → $5.40" | Most polished: playful copy, floating UI chips on photos | Not built for India |
| **Vyapar** | "Best GST Billing Software for Small Businesses in India" | None beyond OCR scan-to-bill | Lifetime free plan | A "day in the life" timeline, live counters, language chips in native scripts | Very long page, keyword-stuffed headings |
| **Busy** | "#1 Accounting & GST Billing Software for SMBs" | None | ₹5,000+/year (listed in the FAQ) | Free GST and HSN tools used to bring in visitors | No product screenshots on the home page |

**Patterns every good site shares:** a hero naming the job plus GST, one strong CTA, a big customer count, real product UI, industry pages, transparent INR pricing, a long FAQ, and a switching offer from Tally.

**Gaps no competitor fills, which this site now takes:**
- **AI visitors can try.** Every competitor's AI is a static picture. iAccount's site has a working DeltaIQ demo in the hero and on Alt+K.
- **AI that shows its proof.** None shows where an answer comes from. DeltaIQ links every answer to its report.
- **AI in Indian languages.** Nobody shows a regional-language AI question. The site shows a Gujarati one (to be confirmed by the owner).
- **Books that check themselves.** No competitor shows proactive problem detection. The "Needs attention" demo does.
- **GST-specific AI and checks.** GSTR-2B matching is shown working, not just listed.

## 4. Positioning: what iAccount can own

1. **"Accounting that answers back."** Competitors describe AI as automation or a bolt-on. iAccount already has a working assistant that cites its source report, is read-only and respects permissions. That makes it the most trustworthy AI story in Indian accounting.
2. **Ask in your language.** Real users ask DeltaIQ in Gujarati. No competitor site shows a regional-language AI conversation. (Confirm the officially supported languages first.)
3. **Keyboard-first like Tally, smart like modern SaaS.** This links the familiar to the new.
4. **Books that check themselves.** The "Needs attention" checks are a concrete, visual proof of intelligence.
5. **Built for Indian manufacturing and EPC.** Retention, security deposits, 4-level approvals, gate-to-ledger. Most generic SME tools don't cover this.
6. **Direct engineering team in Ahmedabad.** Training in English, Hindi and Gujarati, and no dealer middlemen.

## 5. Creative concept

**"The Living Ledger":** Delta brand colours and the Inter font, with three new ideas:
- **Δ = change.** The Delta triangle becomes the site's motif, and "Δ chips" show how figures change.
- **From bahi-khata to AI.** The hero background is a ruled ledger page that turns into a live digital grid, then into the AI panel.
- **Two modes.** Light "Ledger" sections for the product, and a dark night-teal "Intelligence" mode whenever DeltaIQ appears.

Signature interactions: a live-looking DeltaIQ chat in the hero; Alt+K opens it on any page (just like the product); a keyboard playground; a "watch a sale post itself" double-entry animation; a self-checking balance scale; a GSTR-2B matching animation; an approval relay; a Profit Bridge waterfall; an ecosystem orbit; a month-end time calculator; and a 404 page that "doesn't tally".

The full build instructions are in [02-master-prompt.md](./02-master-prompt.md).

## 6. Free demo, footer and FAQ research (Dec 2026)

- **Tally** (`/tally-prime-demo/`): "Explore TallyPrime Instantly", no installation, a click-through demo with pulsing hotspots, chapters and Restart, ending in "start your free trial" and "Talk to an advisor".
- **Zoho Books**: a "Demo organization" opens the real app with no sign-up, under a sticky "DEMO ACCOUNT" banner and a "Test organization" label. Saving is blocked. There is no guided tour, and its generated dummy data looks fake (random product names, $ mixed with ₹).
- **Busy and Vyapar**: no web demo. Their demos are downloads or trials behind a phone-number form.
- **What we took for the Free demo:** no sign-up; a clear demo banner and a "Demo company" tag; believable Indian dummy data whose totals add up; a payment summary strip above the invoices; CGST+SGST vs IGST by state; a guided tour with a pulsing highlight and an end card with next steps; a demo-only save notice.
- **Footer:** most sites put a CTA strip above the footer and use a 12-column grid (brand, link columns, contact). Ours has four next-step cards with one primary, then brand, Product, Industries, Company and "Talk to us" columns, office cards and a bottom bar.
- **FAQ:** competitors use a single column with no contact card. Ours has a sticky left column with topics and a "Still have a question?" card, and grouped questions on the right with the first one open. It includes FAQPage JSON-LD.

## 7. deltainfosoft.com layout, measured again (Dec 2026)

Delta's site has been rebuilt (Tailwind, Inter). Measured with a headless browser at 1920, 1440, 1280, 768 and 390px wide:

| What | deltainfosoft.com | This site now |
|---|---|---|
| Content frame | `max-w-7xl` = 1280px, centred | Same (`Container`) |
| Side padding | 16px phone, 24px tablet, 32px desktop (`px-4 sm:px-6 lg:px-8`) | Same |
| Header | Full width, logo near the left edge, nav centred, CTA at the right | Same |
| Section spacing | `py-12 md:py-20`: 48px on phones, 80px from 768px up (a few feature sections use 96–128px) | `py-12 md:py-20` everywhere |
| Grid gaps | 24px, 32px on desktop | 16–32px |
| H1 | Inter 84px bold, line-height 1, tracking −0.05em (36px on phones) | 84px bold, tracking −0.04em (48px on phones) |
| H2 | Inter 48px semibold | 48px semibold |
| Footer | Same 1280px frame, 64px top padding | Same frame |

Also changed in this round, following "use only dummy data": client names, testimonials and client case results copied from deltainfosoft.com were removed. The logo strip now shows kinds of business, and the stories and results are labelled illustrative, using the dummy company.
