/**
 * Scripted GroNiq AI conversations for the website demos.
 * All figures come from content/demo-data.ts: dummy data for an invented
 * company. The real GroNiq AI answers from the customer's own live books.
 */
import {
  bankAccounts,
  branchReceivables,
  demoCompany,
  gstNov,
  L,
  monthlyCash,
  monthlySales,
  months,
  profitBridge,
  topCustomers,
  topSuppliers,
  topVendorsThisMonth,
  totals,
} from "./demo-data";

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
  source: { label: string };
  /** Words that point to this scripted answer (library questions only). */
  keywords?: string[];
  /** Follow-up questions offered under the answer. */
  suggestions?: string[];
  /** A short note on what the figures cover, e.g. "Sales by branch isn't in these books". */
  note?: string;
  /** Who read the question: Claude ("ai") or the built-in parser ("local"). Figures always come from the books. */
  via?: "ai" | "local";
};

export const sampleCompany = demoCompany.name;

const inr = (n: number) => "₹" + new Intl.NumberFormat("en-IN").format(n);
const lakh = (n: number, d = 1) => `₹${(n / L).toFixed(d)} lakh`;
const shortL = (n: number) => `₹${Number((n / L).toFixed(2))} L`;

const topOutstanding = topCustomers.reduce((s, c) => s + c.outstanding, 0);
const vendorsTop5 = topVendorsThisMonth.reduce((s, v) => s + v.purchases, 0);
const bestMonthIdx = monthlySales.indexOf(Math.max(...monthlySales));
const salesGrowth = Math.round((monthlySales[monthlySales.length - 1] / monthlySales[0] - 1) * 100);
const gross = profitBridge.find((b) => b.label === "Gross profit")!.value;
const net = profitBridge.find((b) => b.label === "Net profit")!.value;
const sales = profitBridge[0].value;
const topBranch = [...branchReceivables].sort((a, b) => b.overdue - a.overdue)[0];
const dueSoon = [...topSuppliers].sort((a, b) => a.dueInDays - b.dueInDays)[0];
const lowCashIdx = monthlyCash.indexOf(Math.min(...monthlyCash));
const downMonths = monthlyCash.map((v, i) => (i > 0 && v < monthlyCash[i - 1] ? months[i] : null)).filter(Boolean);

export const conversations: IQAnswer[] = [
  {
    id: "owed",
    category: "Collections",
    question: "Which customers should we follow up for payment?",
    reading: "Checking receivables by age",
    summary: `Start with these five. Together they owe ${lakh(topOutstanding)} of your ${lakh(totals.receivable)} receivables, and ${lakh(totals.overdue, 2)} of it is past due.`,
    stats: [
      { label: "Receivables", value: inr(totals.receivable) },
      { label: "Past due", value: inr(totals.overdue), tone: "warn" },
      { label: "Customers", value: String(totals.customers) },
    ],
    table: {
      columns: ["Customer", "Outstanding", "Past due"],
      rows: topCustomers.map((c) => [c.name, inr(c.outstanding), c.overdue ? inr(c.overdue) : "—"]),
    },
    source: { label: "Receivables ageing" },
    keywords: ["follow up", "collect", "owe us", "receivable", "overdue", "past due", "outstanding", "udhaar", "baaki"],
  },
  {
    id: "sales",
    category: "Sales",
    question: "Show me the sales trend since April",
    reading: "Adding up the sales register",
    summary: `Sales grew ${salesGrowth}% from April to November. ${months[bestMonthIdx]} was the best month at ₹${monthlySales[bestMonthIdx]} lakh.`,
    stats: [
      { label: "Year to date", value: inr(totals.salesYtd) },
      { label: "Best month", value: `${months[bestMonthIdx]} · ₹${monthlySales[bestMonthIdx]} L`, tone: "up" },
      { label: "Apr → Nov", value: `+${salesGrowth}%`, tone: "up" },
    ],
    chart: { labels: [...months], values: monthlySales, caption: "Sales before GST, ₹ lakh" },
    source: { label: "Sales register" },
    keywords: ["sales", "trend", "revenue", "turnover", "vechan", "bikri"],
  },
  {
    id: "bank",
    category: "Cash & bank",
    question: "Aaje bank ma ketla paisa chhe?",
    translation: "Gujarati: “How much money is in the bank today?”",
    reading: "Reading cash and bank books",
    summary: `You have ${inr(totals.cashAndBank)} across ${bankAccounts.length} accounts today.`,
    stats: [
      { label: "Cash & bank", value: inr(totals.cashAndBank) },
      { label: "In banks", value: inr(totals.bank) },
      { label: "Cash in hand", value: inr(totals.cash) },
    ],
    table: { columns: ["Account", "Balance"], rows: bankAccounts.map((b) => [b.name, inr(b.balance)]) },
    source: { label: "Bank book" },
    keywords: ["bank", "balance", "paisa", "cash in hand", "rokad"],
  },
  {
    id: "profit",
    category: "Profit",
    question: "How much profit have we made this year?",
    reading: "Building the profit & loss",
    summary: `Net profit so far is ₹${net} lakh, ${((net / sales) * 100).toFixed(1)}% of sales. Gross margin is ${((gross / sales) * 100).toFixed(1)}%.`,
    stats: [
      { label: "Sales", value: inr(totals.salesYtd) },
      { label: "Gross profit", value: inr(totals.grossProfit), tone: "up" },
      { label: "Net profit", value: inr(totals.netProfit), tone: "up" },
    ],
    chart: { labels: ["Sales", "Gross", "Net"], values: [sales, gross, net], caption: "Year to date, ₹ lakh" },
    source: { label: "Profit & loss" },
    keywords: ["profit", "loss", "margin", "earning", "nafo", "munafa", "p&l"],
  },
  {
    id: "vendors",
    category: "Purchases",
    question: "Which suppliers did we buy the most from this month?",
    reading: "Reading the purchase register",
    summary: `You bought ${lakh(totals.purchasesThisMonth)} from ${totals.suppliers} suppliers in November. ${topVendorsThisMonth[0].name} leads at ${lakh(topVendorsThisMonth[0].purchases)}.`,
    stats: [
      { label: "Bought this month", value: inr(totals.purchasesThisMonth) },
      { label: "Suppliers", value: String(totals.suppliers) },
      { label: "Top 5 share", value: `${Math.round((vendorsTop5 / totals.purchasesThisMonth) * 100)}%` },
    ],
    table: {
      columns: ["Supplier", "Purchases", "Bills"],
      rows: topVendorsThisMonth.map((v) => [v.name, inr(v.purchases), String(v.bills)]),
    },
    source: { label: "Purchase register" },
    keywords: ["buy", "bought", "purchase", "vendor", "kharidi"],
  },
  {
    id: "branches",
    category: "Branches",
    question: "Compare overdue payments across branches",
    reading: "Comparing receivables by branch",
    summary: `${topBranch.branch} has the most past due: ${shortL(topBranch.overdue)} of your ${shortL(totals.overdue)}.`,
    stats: [
      { label: "Past due, all branches", value: inr(totals.overdue), tone: "warn" },
      { label: "Branches", value: String(branchReceivables.length) },
    ],
    table: {
      columns: ["Branch", "Outstanding", "Past due"],
      rows: branchReceivables.map((b) => [b.branch, inr(b.outstanding), inr(b.overdue)]),
    },
    source: { label: "Receivables by branch" },
    keywords: ["branch", "branches", "compare", "location", "city"],
  },
];

export const moreConversations: IQAnswer[] = [
  {
    id: "payables",
    category: "Payables",
    question: "Which supplier bills are due soon?",
    reading: "Checking payables by due date",
    summary: `You owe suppliers ${lakh(totals.payable)} and nothing is past due. ${shortL(totals.payableDueThisWeek)} falls due this week, to ${dueSoon.name}.`,
    stats: [
      { label: "Payables", value: inr(totals.payable) },
      { label: "Past due", value: "Nothing", tone: "up" },
      { label: "Due this week", value: inr(totals.payableDueThisWeek), tone: "warn" },
    ],
    table: {
      columns: ["Supplier", "Payable", "Due in"],
      rows: topSuppliers.map((s) => [s.name, inr(s.payable), `${s.dueInDays} days`]),
    },
    source: { label: "Payables ageing" },
    keywords: ["supplier bills", "due soon", "payable", "creditor", "we owe", "chukvana"],
  },
  {
    id: "gst",
    category: "GST",
    question: "Is mahine GST kitna bharna hai?",
    translation: "Hindi: “How much GST do we pay this month?”",
    reading: "Preparing the GSTR-3B summary",
    summary: `Net GST to pay for November is ${inr(gstNov.net)}: ${inr(gstNov.output)} output tax less ${inr(gstNov.credit)} input credit.`,
    stats: [
      { label: "Output tax", value: inr(gstNov.output) },
      { label: "Input credit", value: inr(gstNov.credit), tone: "up" },
      { label: "Net to pay", value: inr(gstNov.net), tone: "warn" },
    ],
    table: {
      columns: ["Tax", "Output", "Credit", "Net"],
      rows: gstNov.rows.map((r) => [r.tax, inr(r.output), inr(r.credit), inr(r.net)]),
    },
    source: { label: "GSTR-3B summary" },
    keywords: ["gst", "3b", "itc", "input credit", "bharna", "tax"],
  },
  {
    id: "cashflow",
    category: "Cash flow",
    question: "How has our cash moved since April?",
    reading: "Reading cash flow",
    summary: `Cash and bank grew from ₹${monthlyCash[0]} lakh in April to ₹${monthlyCash[monthlyCash.length - 1]} lakh in November. More went out than came in during ${downMonths.join(", ").replace(/, ([^,]*)$/, " and $1")}.`,
    stats: [
      { label: "Today", value: inr(totals.cashAndBank) },
      {
        label: "Since April",
        value: `+₹${(monthlyCash[monthlyCash.length - 1] - monthlyCash[0]).toFixed(1)} L`,
        tone: "up",
      },
      { label: "Lowest month", value: `${months[lowCashIdx]} · ₹${monthlyCash[lowCashIdx]} L`, tone: "warn" },
    ],
    chart: { labels: [...months], values: monthlyCash, caption: "Cash & bank at month-end, ₹ lakh" },
    source: { label: "Cash flow" },
    keywords: ["cash moved", "cash flow", "cashflow", "inflow", "outflow", "since april"],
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
    const score = (c.keywords ?? []).reduce((s, k) => (t.includes(k) ? s + 1 : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { c, score };
  }
  return best?.c;
}
