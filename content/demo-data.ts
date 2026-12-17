/**
 * DUMMY DATA for the website demos and the sample demo dashboard.
 * Every company, person and figure here is invented. Nothing is taken from a
 * real customer or from any real GroNiq installation.
 * All figures are internally consistent (totals add up), so every demo agrees.
 */

export const demoCompany = {
  name: "Kesar Demo Industries",
  short: "Kesar Demo",
  gstState: "Gujarat",
  fy: "FY 2026-27",
  asOn: "30 Nov 2026",
  branches: ["Ahmedabad", "Surat", "Indore"] as const,
};

export type Branch = (typeof demoCompany.branches)[number];

/** Months of the financial year so far (Apr–Nov). */
export const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] as const;

/** ₹ lakh per month. Sales − expenses = net profit (75.4 L year to date). */
export const monthlySales = [36.2, 38.5, 35.1, 41.8, 44.0, 47.3, 45.6, 52.4];
export const monthlyExpenses = [29.1, 30.4, 28.0, 32.4, 34.0, 36.5, 35.6, 39.5];
/** Cash & bank balance at each month-end, ₹ lakh. */
export const monthlyCash = [8.1, 6.2, 9.7, 12.9, 12.1, 17.4, 16.3, 21.7];

export const L = 100000; // one lakh

export const totals = {
  salesYtd: 34090000,
  expensesYtd: 26550000,
  grossProfit: 11710000,
  netProfit: 7540000,
  cashAndBank: 2168450,
  bank: 2080450,
  cash: 88000,
  receivable: 5136500,
  overdue: 1248700,
  customers: 27,
  payable: 3184200,
  payableDueThisWeek: 430000,
  suppliers: 34,
  purchasesThisMonth: 3120000,
  gstPayable: 363800,
  salesGrowthVsLastYear: "15%",
};

export const bankAccounts = [
  { name: "ICICI Bank · Current A/c", balance: 1284300, kind: "bank" },
  { name: "Bank of Baroda · Cash Credit A/c", balance: 796150, kind: "bank" },
  { name: "Cash in hand", balance: 88000, kind: "cash" },
];

/** Top customers by amount outstanding (₹). Their overdue = all overdue. */
export const topCustomers = [
  { name: "Aarav Infra Projects", branch: "Ahmedabad", outstanding: 1160000, overdue: 420000, oldestDays: 81 },
  { name: "Mehta Agro Foods", branch: "Surat", outstanding: 935000, overdue: 0, oldestDays: 24 },
  { name: "Sunrise Builders", branch: "Ahmedabad", outstanding: 780000, overdue: 315000, oldestDays: 74 },
  { name: "Gokul Fabricators", branch: "Indore", outstanding: 590000, overdue: 264700, oldestDays: 68 },
  { name: "Rathod Traders", branch: "Surat", outstanding: 425000, overdue: 249000, oldestDays: 96 },
] satisfies { name: string; branch: Branch; outstanding: number; overdue: number; oldestDays: number }[];
export const otherCustomers = { count: 22, outstanding: 1246500, overdue: 0 };

export const branchReceivables = [
  { branch: "Ahmedabad", outstanding: 2460000, overdue: 735000 },
  { branch: "Surat", outstanding: 1526500, overdue: 249000 },
  { branch: "Indore", outstanding: 1150000, overdue: 264700 },
] satisfies { branch: Branch; outstanding: number; overdue: number }[];

/** Receivables by age (₹). Credit terms are 60 days, so 61+ is overdue. */
export const ageing = [
  { bucket: "0–30 days", amount: 2510800 },
  { bucket: "31–60 days", amount: 1377000 },
  { bucket: "61–90 days", amount: 812700 },
  { bucket: "90+ days", amount: 436000 },
];

export const topSuppliers = [
  { name: "Prime Steel Corp", payable: 960000, dueInDays: 14 },
  { name: "Vardhman Cables", payable: 615000, dueInDays: 21 },
  { name: "Ambica Packaging", payable: 430000, dueInDays: 5 },
  { name: "Laxmi Hardware", payable: 275000, dueInDays: 28 },
];
export const otherSuppliers = { count: 30, payable: 904200 };

export const topVendorsThisMonth = [
  { name: "Prime Steel Corp", purchases: 810000, bills: 7 },
  { name: "Vardhman Cables", purchases: 485000, bills: 5 },
  { name: "Ambica Packaging", purchases: 340000, bills: 10 },
  { name: "Laxmi Hardware", purchases: 295000, bills: 14 },
  { name: "Swift Logistics", purchases: 262000, bills: 18 },
];

/** GST for November (₹). Output − input credit = net payable. */
export const gstNov = {
  rows: [
    { tax: "CGST", output: 402500, credit: 248300, net: 154200 },
    { tax: "SGST", output: 402500, credit: 248300, net: 154200 },
    { tax: "IGST", output: 246000, credit: 190600, net: 55400 },
  ],
  output: 1051000,
  credit: 687200,
  net: 363800,
  b2bInvoices: 46,
  b2cInvoices: 112,
  twoB: { matched: 38, differs: 3, missingInBooks: 2, missingIn2B: 1 },
};

/** Profit bridge, year to date, ₹ lakh. */
export const profitBridge = [
  { label: "Sales", value: 340.9, kind: "total" as const },
  { label: "Materials", value: -181.2, kind: "minus" as const },
  { label: "Direct labour", value: -42.6, kind: "minus" as const },
  { label: "Gross profit", value: 117.1, kind: "total" as const },
  { label: "Salaries", value: -18.4, kind: "minus" as const },
  { label: "Rent & power", value: -7.9, kind: "minus" as const },
  { label: "Freight", value: -6.3, kind: "minus" as const },
  { label: "Other", value: -9.1, kind: "minus" as const },
  { label: "Net profit", value: 75.4, kind: "total" as const },
];

export type InvoiceStatus = "Paid" | "Unpaid" | "Overdue";
export type DemoInvoice = {
  no: string;
  date: string;
  customer: string;
  branch: Branch;
  taxable: number;
  gstRate: number;
  status: InvoiceStatus;
  eway: "Added" | "Not needed" | "Pending";
};

/** Recent sales invoices (newest first). */
export const recentInvoices: DemoInvoice[] = [
  {
    no: "INV-1538",
    date: "29 Nov",
    customer: "Mehta Agro Foods",
    branch: "Surat",
    taxable: 140000,
    gstRate: 18,
    status: "Unpaid",
    eway: "Added",
  },
  {
    no: "INV-1537",
    date: "28 Nov",
    customer: "Nilkanth Electricals",
    branch: "Ahmedabad",
    taxable: 46500,
    gstRate: 18,
    status: "Paid",
    eway: "Not needed",
  },
  {
    no: "INV-1536",
    date: "27 Nov",
    customer: "Aarav Infra Projects",
    branch: "Ahmedabad",
    taxable: 210000,
    gstRate: 18,
    status: "Unpaid",
    eway: "Pending",
  },
  {
    no: "INV-1535",
    date: "25 Nov",
    customer: "Gokul Fabricators",
    branch: "Indore",
    taxable: 98000,
    gstRate: 12,
    status: "Unpaid",
    eway: "Added",
  },
  {
    no: "INV-1534",
    date: "22 Nov",
    customer: "Patel Seeds & Co.",
    branch: "Surat",
    taxable: 38000,
    gstRate: 5,
    status: "Paid",
    eway: "Not needed",
  },
  {
    no: "INV-1533",
    date: "20 Nov",
    customer: "Sunrise Builders",
    branch: "Ahmedabad",
    taxable: 175000,
    gstRate: 18,
    status: "Unpaid",
    eway: "Added",
  },
  {
    no: "INV-1532",
    date: "18 Nov",
    customer: "Rathod Traders",
    branch: "Surat",
    taxable: 64000,
    gstRate: 18,
    status: "Paid",
    eway: "Added",
  },
  {
    no: "INV-1531",
    date: "14 Nov",
    customer: "Narmada Motors",
    branch: "Indore",
    taxable: 120000,
    gstRate: 28,
    status: "Paid",
    eway: "Added",
  },
  {
    no: "INV-1484",
    date: "22 Sep",
    customer: "Rathod Traders",
    branch: "Surat",
    taxable: 211017, // + 18% GST = ₹2,49,000, Rathod Traders' past-due balance
    gstRate: 18,
    status: "Overdue",
    eway: "Added",
  },
  {
    no: "INV-1466",
    date: "10 Sep",
    customer: "Aarav Infra Projects",
    branch: "Ahmedabad",
    taxable: 355932,
    gstRate: 18,
    status: "Overdue",
    eway: "Added",
  },
];

export const bankTransactions = [
  { date: "29 Nov", text: "NEFT from Aarav Infra Projects", account: "ICICI", amount: 300000 },
  { date: "28 Nov", text: "Payment to Prime Steel Corp", account: "ICICI", amount: -320000 },
  { date: "27 Nov", text: "UPI from Nilkanth Electricals", account: "ICICI", amount: 54870 },
  { date: "26 Nov", text: "GST paid for October", account: "BoB", amount: -341500 },
  { date: "25 Nov", text: "Salaries, November", account: "BoB", amount: -228000 },
  { date: "24 Nov", text: "Cheque from Patel Seeds & Co.", account: "ICICI", amount: 39900 },
];

/** Dummy users and vouchers used in the smaller demos. */
export const demoVouchers = {
  invoice: {
    no: "INV-1538",
    customer: "Mehta Agro Foods",
    item: "Pump sets, 5 nos.",
    taxable: 140000,
    cgst: 12600,
    sgst: 12600,
    total: 165200,
  },
  requisition: { no: "PQ-0112", supplier: "Prime Steel Corp", amount: 320000, bank: "ICICI Bank · Current A/c" },
};

/** Sample GSTR-2B rows (dummy) for the 2B demos and the product film. */
export type Gstr2bStatus = "matched" | "differs" | "missingBooks" | "missing2b";

export const gstr2bSample: {
  portal?: [string, string, string];
  books?: [string, string, string];
  status: Gstr2bStatus;
  note?: string;
}[] = [
  {
    portal: ["Prime Steel Corp", "PSC/2611", "₹3,12,000"],
    books: ["Prime Steel Corp", "PSC/2611", "₹3,12,000"],
    status: "matched",
  },
  {
    portal: ["Vardhman Cables", "VC-0907", "₹94,400"],
    books: ["Vardhman Cables", "VC-0907", "₹94,400"],
    status: "matched",
  },
  {
    portal: ["Ambica Packaging", "AP-338", "₹51,920"],
    books: ["Ambica Packaging", "AP-338", "₹49,560"],
    status: "differs",
    note: "₹2,360 less in books",
  },
  { portal: ["Laxmi Hardware", "LH-1204", "₹22,420"], status: "missingBooks", note: "Bill not entered yet" },
  {
    portal: ["Swift Logistics", "SL-7781", "₹64,900"],
    books: ["Swift Logistics", "SL-7781", "₹64,900"],
    status: "matched",
  },
  { books: ["Orbit Paints", "OPT-045", "₹28,320"], status: "missing2b", note: "Supplier hasn't filed yet" },
  {
    portal: ["Sterling Fasteners", "SF-219", "₹15,340"],
    books: ["Sterling Fasteners", "SF-219", "₹15,340"],
    status: "matched",
  },
];
