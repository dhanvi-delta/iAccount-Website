import type { IconName } from "@/lib/icons";

/**
 * Every feature here exists in iAccount (Delta iERP 2.0, checked Dec 2026).
 * Do not add features that the product does not have.
 */
export type FeatureGroup = {
  id: string;
  title: string;
  short: string;
  icon: IconName;
  summary: string;
  bullets: string[];
  shortcuts?: { key: string; label: string }[];
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "dashboard",
    title: "Dashboard & Insights",
    short: "Money, parties and profit on one screen",
    icon: "LayoutDashboard",
    summary:
      "Open iAccount and see where the money is: cash and bank, who owes you, who you owe, your GST position, sales, expenses, gross and net profit. Every card links to the report behind it.",
    bullets: [
      "“Needs attention” panel flags problems in plain words, like a Balance Sheet that does not tally",
      "Insights: Profit Bridge, Expense Map, Concentration, Heatmaps and Books Activity",
      "Month by month, year by year and margin charts, as a chart or a table",
      "Present mode for board meetings, and one-click export to Excel",
    ],
    shortcuts: [{ key: "UA", label: "Dashboard" }],
  },
  {
    id: "vouchers",
    title: "Vouchers & Billing",
    short: "GST invoices that post themselves",
    icon: "ReceiptText",
    summary:
      "Raise GST sales invoices with bill-to and ship-to, e-way bill details and a straight post to the ledger. Record receipts, payments, journals and contra entries without touching the mouse.",
    bullets: [
      "Sales invoice, proforma invoice, credit and debit notes, bill settlement",
      "Sales Order → Dispatch → Invoice, linked, so the bill matches what left the store",
      "Purchase invoices, expenses and vehicle costs",
      "Drafts, posted and cancelled views, Excel import and a full audit trail",
    ],
    shortcuts: [
      { key: "F1", label: "Cash Receipt" },
      { key: "F2", label: "Cash Payment" },
      { key: "F3", label: "Bank Receipt" },
      { key: "F10", label: "Bank Payment" },
      { key: "F6", label: "Contra" },
      { key: "JV", label: "Journal" },
    ],
  },
  {
    id: "gst-tds",
    title: "GST & TDS",
    short: "Returns, reconciliation and TDS, built in",
    icon: "Landmark",
    summary:
      "GSTR-1 and GSTR-3B straight from your books. Upload GSTR-2B from the portal and iAccount matches it against your purchase bills. TDS reports, RCM register and MSME supplier payments are ready when you need them.",
    bullets: [
      "GSTR-1, GSTR-3B and GSTR-2B reconciliation",
      "E-way bill details on every invoice that needs one",
      "TDS report and TDS on earlier bills",
      "RCM register and MSME supplier payment tracking",
    ],
    shortcuts: [
      { key: "GT", label: "GSTR-1" },
      { key: "GB", label: "GSTR-3B" },
      { key: "GW", label: "GSTR-2B" },
    ],
  },
  {
    id: "reports",
    title: "Report Center",
    short: "160+ reports, plus your own",
    icon: "ChartColumn",
    summary:
      "Every report in one place: financial, GST, books, registers and stock. Design your own, then share it, mail it, schedule it or publish it as a link. Export anything to Excel or PDF.",
    bullets: [
      "Balance Sheet in standard or classic, horizontal or vertical, as-on or monthly",
      "Trial Balance, P&L, Cash Flow, Ledger Ageing, Payment Cycle, Retention Ageing",
      "Day book, cash and bank books, party and GL ledgers, all voucher registers",
      "Favourites, recent reports and usage stats for every report",
    ],
    shortcuts: [
      { key: "BS", label: "Balance Sheet" },
      { key: "PL", label: "Profit & Loss" },
      { key: "TB", label: "Trial Balance" },
    ],
  },
  {
    id: "approvals",
    title: "Approvals & Controls",
    short: "Four approvals before a rupee leaves",
    icon: "ShieldCheck",
    summary:
      "Payment requisitions travel through Team Leader, Taxation, Account HOD and Treasury approval before money is paid. Rights decide who sees and does what, and every change is in the audit log.",
    bullets: [
      "Payment requisition with 4-level approval and an approvals inbox",
      "Role-based rights for every screen and report",
      "Audit Log and Ledger Audit",
      "Vendor registrations checked before a vendor is used",
    ],
    shortcuts: [{ key: "OP", label: "Approvals" }],
  },
  {
    id: "parties",
    title: "Parties & Ledgers",
    short: "Know who owes what, and since when",
    icon: "Users",
    summary:
      "Customers, vendors and a clean chart of accounts. Ageing shows what is overdue and by how long, net of advances, with unapplied receipts called out.",
    bullets: [
      "Customer and vendor masters, vendor registrations",
      "Ledger Ageing for receivables and payables",
      "Customer bills & receipts, security deposits, retention ageing",
      "Payment cycle and MSME supplier payments",
    ],
    shortcuts: [
      { key: "OA", label: "Ledger Ageing" },
      { key: "OC", label: "Chart of Accounts" },
    ],
  },
  {
    id: "assets",
    title: "Fixed Assets",
    short: "From capital WIP to the asset register",
    icon: "Building2",
    summary:
      "Track assets from purchase to the register: categories, capital work in progress and a fixed asset register that ties to your books.",
    bullets: ["Asset categories", "Pending fixed asset WIP", "Fixed asset register"],
    shortcuts: [{ key: "XR", label: "Asset Register" }],
  },
  {
    id: "multi",
    title: "Companies, Branches & Cost Centres",
    short: "One login for every company you run",
    icon: "Network",
    summary:
      "Run several companies and branches with their own GSTINs, switch financial years in a click and split any statement by cost centre.",
    bullets: [
      "Multi-company and multi-branch",
      "Cost-centre split on statements",
      "Financial-year switch",
      "One sign-in for every Delta application you use",
    ],
  },
];

export const featureById = (id: string) => featureGroups.find((f) => f.id === id);
