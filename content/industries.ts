import type { IconName } from "@/lib/icons";

export type Industry = {
  slug: string;
  name: string;
  icon: IconName;
  line: string;
  intro: string;
  pains: string[];
  solves: { title: string; text: string }[];
  /** id of a DeltaIQ sample conversation */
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
    ask: "vendors",
  },
  {
    slug: "pump-industry",
    name: "Pump Manufacturing",
    icon: "Waves",
    line: "Dealer receivables, branches and vendors under control.",
    intro:
      "Delta has worked with Gujarat's pump makers for over a decade. iAccount keeps dealer and branch accounts as clear as the shop floor.",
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
      { title: "GSTR-2B match", text: "Upload the portal file and let iAccount match it to your purchase bills." },
      { title: "MSME payments", text: "Track what is due to MSME suppliers before it is late." },
    ],
    ask: "branches",
  },
  {
    slug: "construction-epc",
    name: "Construction & EPC",
    icon: "HardHat",
    line: "Retention ageing, security deposits and deductions against invoices, built in.",
    intro:
      "Contractors live with retention money, security deposits and deductions on every bill. iAccount tracks them as first-class items, not spreadsheet notes.",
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
      { title: "Ask DeltaIQ", text: "Ask ‘what is current outstanding?’ and get the list in seconds." },
    ],
    ask: "owed",
  },
  {
    slug: "cold-storage-solar",
    name: "Cold Storage & Solar",
    icon: "Snowflake",
    line: "Asset-heavy businesses with clean books and clear receivables.",
    intro:
      "Cold storage and solar EPC businesses carry large assets and long customer cycles. iAccount keeps both visible.",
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
    ask: "profit",
  },
  {
    slug: "education",
    name: "Education Campuses",
    icon: "GraduationCap",
    line: "Receipts, bank reconciliation and payroll for campuses.",
    intro:
      "Schools and colleges handle thousands of receipts and a large payroll. iAccount keeps the accounts office calm.",
    pains: [
      "Thousands of cash and bank receipts every term",
      "Bank reconciliation that never quite closes",
      "Payroll and accounts in separate systems",
    ],
    solves: [
      { title: "Fast receipts", text: "Cash and bank receipts on F1 and F3." },
      { title: "Bank reconciliation", text: "Match your bank statement to your books in one report." },
      { title: "MyTime payroll", text: "Delta MyTime handles attendance to payroll, alongside iAccount." },
      { title: "Audit-ready", text: "Day book, registers and an audit log for every change." },
    ],
    ask: "bank",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
