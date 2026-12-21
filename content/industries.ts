import type { IconName } from "@/lib/icons";

export type Industry = {
  slug: string;
  name: string;
  /** A short label for chips, e.g. on the home hero. */
  short: string;
  icon: IconName;
  line: string;
  intro: string;
  pains: string[];
  solves: { title: string; text: string }[];
  /**
   * Three small "live" cards floating around the illustration in the industry page hero. Each says
   * one thing GroNiq does for this industry, in the words of the solves below. No figures.
   * `wait` shows an amber "in progress" dot instead of a tick. Drafted: owner to confirm
   * (docs/TODO-owner.md item 34).
   */
  heroCards: { icon: IconName; title: string; text: string; wait?: boolean }[];
  /** id of a GroNiq AI sample conversation */
  ask: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-engineering",
    name: "Manufacturing & Engineering",
    short: "Manufacturing",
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
    heroCards: [
      { icon: "DoorOpen", title: "GRN matched", text: "to the purchase bill" },
      { icon: "ClipboardCheck", title: "Approval", text: "level 3 of 4, before payment", wait: true },
      { icon: "BookOpen", title: "Posted", text: "to the ledger, nothing typed twice" },
    ],
    ask: "vendors",
  },
  {
    slug: "pump-industry",
    name: "Pump Manufacturing",
    short: "Pump makers",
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
    heroCards: [
      { icon: "ChartColumn", title: "Dealer ageing", text: "by branch, net of advances" },
      { icon: "ScanLine", title: "GSTR-2B matched", text: "to your purchase bills" },
      { icon: "Scale", title: "MSME due", text: "flagged before it is late", wait: true },
    ],
    ask: "branches",
  },
  {
    slug: "construction-epc",
    name: "Construction & EPC",
    short: "Construction",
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
    heroCards: [
      { icon: "Lock", title: "Retention held", text: "aged by client" },
      { icon: "Scale", title: "Deduction recorded", text: "invoice balance stays true" },
      { icon: "HardHat", title: "Site costs", text: "split by cost centre" },
    ],
    ask: "owed",
  },
  {
    slug: "trading-distribution",
    name: "Trading & Distribution",
    short: "Trading",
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
    heroCards: [
      { icon: "Truck", title: "E-way status", text: "invoices needing details are flagged", wait: true },
      { icon: "Link2", title: "Receipt applied", text: "to the right bills" },
      { icon: "Sparkles", title: "Outstanding?", text: "ask, and see the list in seconds" },
    ],
    ask: "owed",
  },
  {
    slug: "cold-storage-solar",
    name: "Cold Storage & Solar",
    short: "Cold storage & solar",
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
    heroCards: [
      { icon: "Building2", title: "Asset register", text: "from capital WIP, tied to ledgers" },
      { icon: "Lock", title: "Deposits kept apart", text: "from receivables" },
      { icon: "ChartColumn", title: "Profit Bridge", text: "sales to profit, head by head" },
    ],
    ask: "profit",
  },
  {
    slug: "education",
    name: "Education Campuses",
    short: "Schools & colleges",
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
    heroCards: [
      { icon: "ReceiptText", title: "Receipt", text: "cash on F1, bank on F3" },
      { icon: "Landmark", title: "Bank reconciled", text: "statement matched to books" },
      { icon: "Users", title: "Payroll", text: "attendance to payroll with MyTime", wait: true },
    ],
    ask: "bank",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
