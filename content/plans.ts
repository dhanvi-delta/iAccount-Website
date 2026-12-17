/** The three GroNiq plans. Used by /pricing and the plan finder. */
// TODO (owner): decide on public prices. Add `price` to a plan (for example
// { from: "₹1,500", per: "per user / month" }) and the pricing page shows
// "From ₹…" for it; without one it shows "Custom quote".
export type Plan = {
  id: "groniq" | "operations" | "erp";
  name: string;
  /** Large line on the pricing card: what the plan is, in three words. */
  headline: string;
  for: string;
  /** Kinds of business it suits, shown as chips. */
  bestFor: string[];
  /** Heading above the list ("Everything in GroNiq, plus:"). */
  listTitle: string;
  items: string[];
  cta: string;
  featured?: boolean;
  price?: { from: string; per: string };
};

export const plans: Plan[] = [
  {
    id: "groniq",
    name: "GroNiq",
    headline: "Accounting + AI",
    for: "For businesses that want modern, GST-ready books first.",
    bestFor: ["Traders", "Service firms", "Growing SMEs"],
    listTitle: "Includes",
    items: [
      "All 19 GroNiq modules",
      "GroNiq AI assistant",
      "GST & TDS reports, GSTR-2B matching",
      "160+ reports and your own",
      "4-level payment approvals",
    ],
    cta: "Get a GroNiq quote",
  },
  {
    id: "operations",
    name: "GroNiq + Operations",
    headline: "Books + stock + gate",
    for: "For manufacturers and traders who want stock and gate tied to the books.",
    bestFor: ["Manufacturers", "Distributors", "Stock-heavy traders"],
    listTitle: "Everything in GroNiq, plus",
    items: ["Delta Inventory", "Gate & barcode module", "Vendor Portal", "Purchase-to-pay in one flow"],
    cta: "Get an Operations quote",
    featured: true,
  },
  {
    id: "erp",
    name: "Complete Delta iERP",
    headline: "Your whole business",
    for: "For businesses running production, projects, HR and sales on one platform.",
    bestFor: ["Multi-branch", "Production", "Projects & EPC"],
    listTitle: "Everything in Operations, plus",
    items: [
      "PPC: production planning & control",
      "CRM, Proniq and TrackoniQ",
      "MyTime HR & payroll",
      "Custom workflows and reports",
    ],
    cta: "Talk to an ERP expert",
  },
];

/** What every plan includes: service from Delta's own team. */
export const everyPlanIncludes = [
  "Needs assessment & setup",
  "Data migration from Tally, Excel or old software",
  "Training in English, Hindi or Gujarati",
  "AMC support from Delta engineers",
];

/** The "Compare plans" table. Order of `in`: GroNiq, Operations, Complete iERP. */
export const planComparison: { group: string; rows: { label: string; in: [boolean, boolean, boolean] }[] }[] = [
  {
    group: "Accounting & GST",
    rows: [
      { label: "Vouchers, GST invoices and e-way bills", in: [true, true, true] },
      { label: "GSTR-1, GSTR-3B and GSTR-2B matching", in: [true, true, true] },
      { label: "TDS, RCM and MSME reports", in: [true, true, true] },
      { label: "160+ reports, plus your own", in: [true, true, true] },
      { label: "Multi-company, branches and cost centres", in: [true, true, true] },
      { label: "4-level payment approvals and audit log", in: [true, true, true] },
      { label: "GroNiq AI: ask your books in plain words", in: [true, true, true] },
    ],
  },
  {
    group: "Operations",
    rows: [
      { label: "Delta Inventory", in: [false, true, true] },
      { label: "Gate & barcode", in: [false, true, true] },
      { label: "Vendor Portal", in: [false, true, true] },
      { label: "Purchase-to-pay in one flow", in: [false, true, true] },
    ],
  },
  {
    group: "Whole business",
    rows: [
      { label: "PPC: production planning & control", in: [false, false, true] },
      { label: "CRM, Proniq and TrackoniQ", in: [false, false, true] },
      { label: "MyTime HR & payroll", in: [false, false, true] },
      { label: "Custom workflows and reports", in: [false, false, true] },
    ],
  },
  {
    group: "Service from Delta",
    rows: [
      { label: "Setup, data migration and training", in: [true, true, true] },
      { label: "AMC support from Delta's engineers", in: [true, true, true] },
    ],
  },
];
