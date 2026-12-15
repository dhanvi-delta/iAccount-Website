/** The three iAccount plans. Used by /pricing and the plan finder. */
// TODO (owner): decide on public plans. Until then, the site is quote-based and shows no prices.
export const plans = [
  {
    name: "iAccount",
    for: "For businesses that want modern, GST-ready books first.",
    items: [
      "All 19 iAccount modules",
      "DeltaIQ AI assistant",
      "GST & TDS reports, GSTR-2B matching",
      "160+ reports and your own",
      "4-level payment approvals",
    ],
  },
  {
    name: "iAccount + Operations",
    for: "For manufacturers and traders who want stock and gate tied to the books.",
    items: [
      "Everything in iAccount",
      "Delta Inventory",
      "Gate & barcode module",
      "Vendor Portal",
      "Purchase-to-pay in one flow",
    ],
    featured: true,
  },
  {
    name: "Complete Delta iERP",
    for: "For businesses running production, projects, HR and sales on one platform.",
    items: [
      "Everything in Operations",
      "PPC: production planning & control",
      "CRM, Proniq and TrackoniQ",
      "MyTime HR & payroll",
      "Custom workflows and reports",
    ],
  },
];
