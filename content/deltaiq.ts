/**
 * Scripted DeltaIQ conversations for the website demo.
 * All figures belong to a fictional sample company ("Your Company Pvt. Ltd.").
 * The real DeltaIQ answers from the customer's own live books.
 */
export type IQAnswer = {
  id: string;
  category: string;
  question: string;
  /** Shown as a small hint when the question is not in English. */
  translation?: string;
  reading: string;
  summary: string;
  stats: { label: string; value: string; tone?: "up" | "down" | "warn" }[];
  chart?: { labels: string[]; values: number[]; caption: string };
  table?: { columns: string[]; rows: string[][] };
  source: { label: string; code: string };
  keywords: string[];
};

export const sampleCompany = "Your Company Pvt. Ltd.";

export const conversations: IQAnswer[] = [
  {
    id: "owed",
    category: "Money owed",
    question: "Which customers owe us the most, and how much is overdue?",
    reading: "Reading Ledger Ageing",
    summary: "Your top 5 customers owe ₹31.6 lakh of your ₹42.2 lakh receivables. ₹9.84 lakh of it is overdue.",
    stats: [
      { label: "Total receivable", value: "₹42,15,800" },
      { label: "Overdue", value: "₹9,84,200", tone: "warn" },
      { label: "Customers", value: "23" },
    ],
    table: {
      columns: ["Customer", "Outstanding", "Overdue"],
      rows: [
        ["Shakti Infra Projects", "₹9,80,000", "₹3,40,000"],
        ["Om Sai Traders", "₹7,45,000", "—"],
        ["Patel Agro Industries", "₹6,20,000", "₹2,85,000"],
        ["Kaveri Builders", "₹4,90,000", "₹1,90,000"],
        ["Ganga Fabricators", "₹3,25,000", "₹1,69,200"],
      ],
    },
    source: { label: "Ledger Ageing", code: "OA" },
    keywords: ["owe", "overdue", "outstanding", "receivable", "udhaar", "baaki", "due", "customer"],
  },
  {
    id: "sales",
    category: "Sales",
    question: "How are sales trending month by month this year?",
    reading: "Reading Sales Register",
    summary: "Sales are up 48% from April to November. November was your best month at ₹43.4 lakh.",
    stats: [
      { label: "Year to date", value: "₹2,84,60,000" },
      { label: "Best month", value: "Nov · ₹43.4 L", tone: "up" },
      { label: "Apr → Nov", value: "+48%", tone: "up" },
    ],
    chart: {
      labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
      values: [29.4, 31.2, 33.8, 34.6, 36.1, 38.9, 37.2, 43.4],
      caption: "Sales before GST, ₹ lakh",
    },
    source: { label: "Sales Register", code: "LG" },
    keywords: ["sales", "trend", "month", "revenue", "turnover", "vechan", "bikri"],
  },
  {
    id: "bank",
    category: "Cash & bank",
    question: "Mane bank balance janav",
    translation: "Gujarati: “Tell me my bank balance”",
    reading: "Reading Date-wise Bank Book",
    summary: "Your cash and bank balance today is ₹18,42,350 across 3 accounts.",
    stats: [
      { label: "Cash & bank", value: "₹18,42,350" },
      { label: "Bank", value: "₹17,69,350" },
      { label: "Cash", value: "₹73,000" },
    ],
    table: {
      columns: ["Account", "Balance"],
      rows: [
        ["HDFC Bank · Current A/c", "₹11,20,400"],
        ["SBI · Cash Credit A/c", "₹6,48,950"],
        ["Cash in hand", "₹73,000"],
      ],
    },
    source: { label: "Date-wise Bank Book", code: "DB" },
    keywords: ["bank", "balance", "cash", "janav", "batao", "kitna", "paisa"],
  },
  {
    id: "profit",
    category: "Profit",
    question: "What is our profit so far this year?",
    reading: "Reading Profit & Loss",
    summary: "Net profit so far is ₹63.25 lakh, 22.2% of sales. Gross margin is 33.9%.",
    stats: [
      { label: "Sales", value: "₹2,84,60,000" },
      { label: "Gross profit", value: "₹96,40,000", tone: "up" },
      { label: "Net profit", value: "₹63,25,000", tone: "up" },
    ],
    chart: {
      labels: ["Sales", "Gross", "Net"],
      values: [284.6, 96.4, 63.25],
      caption: "Year to date, ₹ lakh",
    },
    source: { label: "Profit & Loss", code: "PL" },
    keywords: ["profit", "loss", "margin", "earning", "nafo", "munafa", "p&l", "pl"],
  },
  {
    id: "vendors",
    category: "Purchases",
    question: "Top 10 vendors by purchase this month",
    reading: "Reading Purchase Register",
    summary:
      "You bought ₹26.8 lakh from 31 vendors this month. The top 5 are below; Shree Steel Traders leads at ₹7.2 lakh.",
    stats: [
      { label: "Purchases this month", value: "₹26,80,000" },
      { label: "Vendors", value: "31" },
      { label: "Top 5 share", value: "71%" },
    ],
    table: {
      columns: ["Vendor", "Purchases", "Bills"],
      rows: [
        ["Shree Steel Traders", "₹7,20,000", "6"],
        ["Sagar Cables", "₹4,10,000", "4"],
        ["Om Packaging", "₹3,05,000", "9"],
        ["Rajdeep Hardware", "₹2,40,000", "12"],
        ["Navsari Transport", "₹2,28,000", "15"],
      ],
    },
    source: { label: "Purchase Register", code: "PU" },
    keywords: ["vendor", "supplier", "purchase", "bought", "kharid", "top"],
  },
  {
    id: "branches",
    category: "Branches",
    question: "Which branch has the most overdue receivables?",
    reading: "Reading Ledger Ageing · all branches",
    summary: "Ahmedabad has the most overdue: ₹5.1 lakh of your ₹9.84 lakh overdue receivables.",
    stats: [
      { label: "Overdue, all branches", value: "₹9,84,200", tone: "warn" },
      { label: "Branches", value: "3" },
    ],
    table: {
      columns: ["Branch", "Outstanding", "Overdue"],
      rows: [
        ["Ahmedabad", "₹21,40,000", "₹5,10,000"],
        ["Vadodara", "₹12,55,800", "₹3,05,000"],
        ["Jaipur", "₹8,20,000", "₹1,69,200"],
      ],
    },
    source: { label: "Ledger Ageing", code: "OA" },
    keywords: ["branch", "branches", "location", "city"],
  },
];

export const moreConversations: IQAnswer[] = [
  {
    id: "payables",
    category: "Payables",
    question: "Which suppliers do we owe the most?",
    reading: "Reading Ledger Ageing · payables",
    summary: "You owe ₹27.6 lakh to suppliers and nothing is overdue. ₹3.85 lakh falls due this week, to Om Packaging.",
    stats: [
      { label: "Total payable", value: "₹27,63,400" },
      { label: "Overdue", value: "Nothing", tone: "up" },
      { label: "Due this week", value: "₹3,85,000", tone: "warn" },
    ],
    table: {
      columns: ["Supplier", "Payable", "Due in"],
      rows: [
        ["Shree Steel Traders", "₹8,40,000", "12 days"],
        ["Sagar Cables", "₹5,20,000", "20 days"],
        ["Om Packaging", "₹3,85,000", "6 days"],
        ["Rajdeep Hardware", "₹2,10,000", "25 days"],
      ],
    },
    source: { label: "Ledger Ageing", code: "OA" },
    keywords: ["suppliers do we owe", "we owe", "payable", "creditor", "dues", "chukvana"],
  },
  {
    id: "gst",
    category: "GST",
    question: "What is our GST position this month?",
    reading: "Reading GSTR-3B",
    summary: "Net GST payable for November is ₹3,12,640: ₹8,94,600 output GST less ₹5,81,960 input tax credit.",
    stats: [
      { label: "Output GST", value: "₹8,94,600" },
      { label: "Input credit", value: "₹5,81,960", tone: "up" },
      { label: "Net payable", value: "₹3,12,640", tone: "warn" },
    ],
    table: {
      columns: ["Tax", "Output", "Credit", "Net"],
      rows: [
        ["CGST", "₹3,41,300", "₹2,10,480", "₹1,30,820"],
        ["SGST", "₹3,41,300", "₹2,10,480", "₹1,30,820"],
        ["IGST", "₹2,12,000", "₹1,61,000", "₹51,000"],
      ],
    },
    source: { label: "GSTR-3B", code: "GB" },
    keywords: ["gst position", "gst", "3b", "itc", "input credit", "input tax", "output tax", "tax position"],
  },
  {
    id: "cashflow",
    category: "Cash flow",
    question: "How is cash flowing this year?",
    reading: "Reading Cash Flow",
    summary:
      "Cash and bank grew from ₹6.4 lakh in April to ₹18.4 lakh in November. More money went out than came in during May, August and October.",
    stats: [
      { label: "Closing today", value: "₹18,42,350" },
      { label: "Since April", value: "+₹12.0 L", tone: "up" },
      { label: "Lowest month", value: "May · ₹4.6 L", tone: "warn" },
    ],
    chart: {
      labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
      values: [6.4, 4.6, 8.2, 11.1, 10.5, 15.6, 14.6, 18.4],
      caption: "Cash & bank at month-end, ₹ lakh",
    },
    source: { label: "Cash Flow", code: "WF" },
    keywords: ["cash flow", "cashflow", "flowing", "inflow", "outflow", "liquidity"],
  },
];

export const allConversations: IQAnswer[] = [...conversations, ...moreConversations];

/** Ready-made questions by role, for the question library. Every id has a scripted answer. */
export const roleQuestions: { role: string; blurb: string; ids: string[] }[] = [
  { role: "Owner", blurb: "The big picture, any time of day.", ids: ["profit", "sales", "owed", "cashflow"] },
  {
    role: "Finance head",
    blurb: "Control across branches and taxes.",
    ids: ["gst", "branches", "payables", "cashflow"],
  },
  {
    role: "Accountant",
    blurb: "Quick checks without opening five reports.",
    ids: ["bank", "payables", "vendors", "gst"],
  },
  { role: "Sales head", blurb: "Who to call, and how sales are moving.", ids: ["owed", "sales", "branches", "profit"] },
];

export function matchConversation(text: string): IQAnswer | undefined {
  const t = text.toLowerCase();
  let best: { c: IQAnswer; score: number } | undefined;
  for (const c of allConversations) {
    const score = c.keywords.reduce((s, k) => (t.includes(k) ? s + 1 : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { c, score };
  }
  return best?.c;
}
