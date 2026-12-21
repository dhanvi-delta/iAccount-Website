import type { IconName } from "@/lib/icons";

export type Industry = {
  slug: string;
  name: string;
  icon: IconName;
  line: string;
  intro: string;
  pains: string[];
  solves: { title: string; text: string }[];
  /**
   * How work moves in this industry, first step to the books. Drives the animated flow in the
   * industry page hero. Drafted from the pains and solves above: the owner should confirm the steps
   * (docs/TODO-owner.md item 34).
   */
  flow: { icon: IconName; label: string; title: string; text: string }[];
  /** id of a GroNiq AI sample conversation */
  ask: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-engineering",
    name: "Manufacturing & Engineering",
    icon: "Factory",
    line: "GRN to purchase bill to ledger, with stock and production on the same items.",
    intro:
      "For manufacturers and engineering units who need the books to agree with the store, the shop floor and the gate.",
    pains: [
      "Purchase bills that don't match what the store received",
      "Month-end stuck waiting for stock and production figures",
      "Owners asking for numbers that take a day to pull together",
    ],
    solves: [
      { title: "Gate to ledger", text: "No goods receipt without a gate entry, and GRNs flow into purchase entries." },
      {
        title: "One set of masters",
        text: "Items, parties and ledgers are shared with Inventory and PPC, so nothing is typed twice.",
      },
      {
        title: "Approvals before payment",
        text: "Payment requisitions pass four levels of approval before money leaves.",
      },
      { title: "Fixed assets", text: "Plant and machinery from capital WIP to the asset register." },
    ],
    flow: [
      {
        icon: "DoorOpen",
        label: "Gate entry",
        title: "Gate entry first",
        text: "No goods receipt without a gate entry, so nothing reaches the store unrecorded.",
      },
      {
        icon: "Boxes",
        label: "GRN",
        title: "Goods receipt note",
        text: "The store records what actually arrived, against the gate entry.",
      },
      {
        icon: "ReceiptText",
        label: "Purchase bill",
        title: "Purchase bill from the GRN",
        text: "GRNs flow into purchase entries, so the bill agrees with what the store received.",
      },
      {
        icon: "BookOpen",
        label: "Ledger",
        title: "Straight to the ledger",
        text: "Items, parties and ledgers are shared with Inventory and PPC, so nothing is typed twice.",
      },
      {
        icon: "ClipboardCheck",
        label: "Approval",
        title: "Four levels of approval",
        text: "Payment requisitions pass four levels of approval before money leaves.",
      },
      {
        icon: "Banknote",
        label: "Payment",
        title: "Payment, then books closed",
        text: "Approved payments are posted to the same ledgers, ready for month-end.",
      },
    ],
    ask: "vendors",
  },
  {
    slug: "pump-industry",
    name: "Pump Manufacturing",
    icon: "Waves",
    line: "Dealer receivables, branches and vendors under control.",
    intro:
      "Delta has worked with Gujarat's pump makers for over a decade. GroNiq keeps dealer and branch accounts as clear as the shop floor.",
    pains: [
      "Dealer outstanding spread across branches",
      "Vendor bills checked by hand against receipts",
      "GST reconciliation that eats the first week of the month",
    ],
    solves: [
      { title: "Branch-wise ageing", text: "See overdue receivables by branch and by customer, net of advances." },
      {
        title: "Vendor Portal",
        text: "Suppliers register, get scored at every approval level, then see their own orders and payments.",
      },
      { title: "GSTR-2B match", text: "Upload the portal file and let GroNiq match it to your purchase bills." },
      { title: "MSME payments", text: "Track what is due to MSME suppliers before it is late." },
    ],
    flow: [
      {
        icon: "Users",
        label: "Vendor signs up",
        title: "Vendor Portal",
        text: "Suppliers register themselves and are scored at every approval level.",
      },
      {
        icon: "ReceiptText",
        label: "Purchase bill",
        title: "Purchase bill",
        text: "Vendor bills are booked in GroNiq, against what was received.",
      },
      {
        icon: "ScanLine",
        label: "GSTR-2B match",
        title: "GSTR-2B match",
        text: "Upload the portal file and let GroNiq match it to your purchase bills.",
      },
      {
        icon: "Scale",
        label: "MSME due",
        title: "MSME payments",
        text: "Track what is due to MSME suppliers before it is late.",
      },
      {
        icon: "Building2",
        label: "Branch sales",
        title: "Sales by branch",
        text: "Sales are booked branch by branch, in the same books as purchases.",
      },
      {
        icon: "ChartColumn",
        label: "Dealer ageing",
        title: "Branch-wise ageing",
        text: "See overdue receivables by branch and by customer, net of advances.",
      },
    ],
    ask: "branches",
  },
  {
    slug: "construction-epc",
    name: "Construction & EPC",
    icon: "HardHat",
    line: "Retention ageing, security deposits and deductions against invoices, built in.",
    intro:
      "Contractors live with retention money, security deposits and deductions on every bill. GroNiq tracks them as first-class items, not spreadsheet notes.",
    pains: [
      "Retention money nobody follows up",
      "Client deductions that leave invoices half-settled",
      "Site expenses approved on WhatsApp, booked weeks later",
    ],
    solves: [
      { title: "Retention Ageing MIS", text: "Every retained amount, by client and by age." },
      { title: "Security deposits", text: "Customer security deposits recorded and reported on their own." },
      {
        title: "Deductions against invoices",
        text: "Record what the client deducted and keep the invoice balance true.",
      },
      { title: "Cost centres", text: "Split statements by cost centre to see each site or project on its own." },
    ],
    flow: [
      {
        icon: "HardHat",
        label: "Site expense",
        title: "Site expenses",
        text: "Split statements by cost centre to see each site or project on its own.",
      },
      {
        icon: "FileSpreadsheet",
        label: "Client invoice",
        title: "Client invoice",
        text: "Bill the client, with deductions and retention handled in the same place.",
      },
      {
        icon: "Scale",
        label: "Deduction",
        title: "Deductions against invoices",
        text: "Record what the client deducted and keep the invoice balance true.",
      },
      {
        icon: "Lock",
        label: "Retention",
        title: "Retention held",
        text: "Retained amounts are tracked as first-class items, not spreadsheet notes.",
      },
      {
        icon: "ShieldCheck",
        label: "Deposit",
        title: "Security deposits",
        text: "Customer security deposits are recorded and reported on their own.",
      },
      {
        icon: "History",
        label: "Retention ageing",
        title: "Retention Ageing MIS",
        text: "Every retained amount, by client and by age, so someone can follow it up.",
      },
    ],
    ask: "owed",
  },
  {
    slug: "trading-distribution",
    name: "Trading & Distribution",
    icon: "Truck",
    line: "Fast GST billing with e-way details, and receivables that don't slip.",
    intro: "For traders and distributors who bill all day and need to know who has paid by evening.",
    pains: [
      "Invoices going out without the e-way bill details",
      "Receipts not applied to the right bills",
      "No quick answer to ‘how much is outstanding?’",
    ],
    solves: [
      { title: "Keyboard-first billing", text: "F-keys and two-letter codes for every screen, so billing stays fast." },
      { title: "E-way status", text: "See which invoices over the limit still need e-way details." },
      { title: "Unapplied receipts", text: "The dashboard calls out money received but not set against bills." },
      { title: "Ask GroNiq AI", text: "Ask ‘what is current outstanding?’ and get the list in seconds." },
    ],
    flow: [
      {
        icon: "Keyboard",
        label: "Bill",
        title: "Keyboard-first billing",
        text: "F-keys and two-letter codes for every screen, so billing stays fast.",
      },
      {
        icon: "Truck",
        label: "E-way",
        title: "E-way status",
        text: "See which invoices over the limit still need e-way details.",
      },
      {
        icon: "Banknote",
        label: "Receipt",
        title: "Receipts",
        text: "Receipts are entered against the customer, ready to apply to bills.",
      },
      {
        icon: "Link2",
        label: "Apply",
        title: "Unapplied receipts",
        text: "The dashboard calls out money received but not set against bills.",
      },
      {
        icon: "Sparkles",
        label: "Outstanding",
        title: "Ask: what is outstanding?",
        text: "Ask GroNiq AI ‘what is current outstanding?’ and get the list in seconds.",
      },
    ],
    ask: "owed",
  },
  {
    slug: "cold-storage-solar",
    name: "Cold Storage & Solar",
    icon: "Snowflake",
    line: "Asset-heavy businesses with clean books and clear receivables.",
    intro:
      "Cold storage and solar EPC businesses carry large assets and long customer cycles. GroNiq keeps both visible.",
    pains: [
      "Large assets tracked outside the books",
      "Customer deposits and advances mixed with receivables",
      "Profit known only after the auditor visits",
    ],
    solves: [
      { title: "Fixed asset register", text: "From capital WIP to the register, tied to your ledgers." },
      { title: "Deposits kept apart", text: "Customer security deposits are reported on their own." },
      { title: "Profit Bridge", text: "See how sales become profit, head by head, any day of the year." },
      { title: "Cash Flow", text: "Cash Flow and Payment Cycle reports, live." },
    ],
    flow: [
      {
        icon: "Building2",
        label: "Capital WIP",
        title: "Capital WIP",
        text: "Capital work in progress is where an asset starts, on its way to the register.",
      },
      {
        icon: "BookOpen",
        label: "Asset register",
        title: "Fixed asset register",
        text: "From capital WIP to the register, tied to your ledgers.",
      },
      {
        icon: "Lock",
        label: "Deposits",
        title: "Deposits kept apart",
        text: "Customer security deposits are reported on their own, not mixed with receivables.",
      },
      {
        icon: "ChartColumn",
        label: "Profit",
        title: "Profit Bridge",
        text: "See how sales become profit, head by head, any day of the year.",
      },
      { icon: "Waves", label: "Cash flow", title: "Cash Flow", text: "Cash Flow and Payment Cycle reports, live." },
    ],
    ask: "profit",
  },
  {
    slug: "education",
    name: "Education Campuses",
    icon: "GraduationCap",
    line: "Receipts, bank reconciliation and payroll for campuses.",
    intro:
      "Schools and colleges handle thousands of receipts and a large payroll. GroNiq keeps the accounts office calm.",
    pains: [
      "Thousands of cash and bank receipts every term",
      "Bank reconciliation that never quite closes",
      "Payroll and accounts in separate systems",
    ],
    solves: [
      { title: "Fast receipts", text: "Cash and bank receipts on F1 and F3." },
      { title: "Bank reconciliation", text: "Match your bank statement to your books in one report." },
      { title: "MyTime payroll", text: "Delta MyTime handles attendance to payroll, alongside GroNiq." },
      { title: "Audit-ready", text: "Day book, registers and an audit log for every change." },
    ],
    flow: [
      { icon: "ReceiptText", label: "Receipts", title: "Fast receipts", text: "Cash and bank receipts on F1 and F3." },
      {
        icon: "Landmark",
        label: "Bank reconciliation",
        title: "Bank reconciliation",
        text: "Match your bank statement to your books in one report.",
      },
      {
        icon: "Users",
        label: "Payroll",
        title: "MyTime payroll",
        text: "Delta MyTime handles attendance to payroll, alongside GroNiq.",
      },
      {
        icon: "History",
        label: "Audit trail",
        title: "Audit-ready",
        text: "Day book, registers and an audit log for every change.",
      },
    ],
    ask: "bank",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
