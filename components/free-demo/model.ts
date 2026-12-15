import {
  ageing,
  branchReceivables,
  gstNov,
  L,
  monthlyExpenses,
  monthlySales,
  months,
  recentInvoices,
  topCustomers,
  totals,
  type Branch,
  type DemoInvoice,
} from "@/content/demo-data";

export type View = "dashboard" | "invoices" | "receivables" | "payables" | "banking" | "gst" | "reports";
export type Period = "month" | "quarter" | "ytd";
export type BranchFilter = "All" | Branch;

export const periodLabels: Record<Period, string> = {
  month: "This month",
  quarter: "This quarter",
  ytd: "Year to date",
};

/** Month indexes (0 = Apr) in each period, and the period it is compared with. */
export const periodMonths: Record<Period, { now: number[]; before: number[]; compareLabel: string }> = {
  month: { now: [7], before: [6], compareLabel: "vs October" },
  quarter: { now: [6, 7], before: [3, 4], compareLabel: "vs Jul–Aug" },
  ytd: { now: [0, 1, 2, 3, 4, 5, 6, 7], before: [], compareLabel: "vs last year" },
};

export const invoiceTotal = (i: DemoInvoice) => Math.round(i.taxable * (1 + i.gstRate / 100));
export const invoiceTax = (i: DemoInvoice) => invoiceTotal(i) - i.taxable;

const sumIdx = (arr: number[], idx: number[]) => idx.reduce((s, i) => s + arr[i], 0);

export type Figures = ReturnType<typeof computeFigures>;

/**
 * Everything the dashboard shows, worked out from the dummy data plus any
 * invoices the visitor raised in this session (all dated November).
 */
export function computeFigures(period: Period, branch: BranchFilter, added: DemoInvoice[]) {
  const addedTaxable = added.reduce((s, i) => s + i.taxable, 0);
  const addedTotal = added.reduce((s, i) => s + invoiceTotal(i), 0);
  const addedTax = addedTotal - addedTaxable;
  const p = periodMonths[period];

  const sales = Math.round(sumIdx(monthlySales, p.now) * L) + addedTaxable;
  const expenses = Math.round(sumIdx(monthlyExpenses, p.now) * L);
  const net = sales - expenses;
  const salesBefore = p.before.length
    ? Math.round(sumIdx(monthlySales, p.before) * L)
    : Math.round(totals.salesYtd / 1.15);
  const salesDelta = ((sales - salesBefore) / salesBefore) * 100;
  const netBefore = p.before.length
    ? Math.round((sumIdx(monthlySales, p.before) - sumIdx(monthlyExpenses, p.before)) * L)
    : Math.round(totals.netProfit / 1.12);
  const netDelta = ((net - netBefore) / netBefore) * 100;

  const branchRow = branch === "All" ? null : branchReceivables.find((b) => b.branch === branch)!;
  const addedHere = added
    .filter((i) => branch === "All" || i.branch === branch)
    .reduce((s, i) => s + invoiceTotal(i), 0);
  const receivable = (branchRow ? branchRow.outstanding : totals.receivable) + addedHere;
  const overdue = branchRow ? branchRow.overdue : totals.overdue;

  const customers = topCustomers.filter((c) => branch === "All" || c.branch === branch);
  const invoices = [...added, ...recentInvoices].filter((i) => branch === "All" || i.branch === branch);

  // Ageing: new invoices are 0–30 days old. Branch view scales the buckets.
  const scale = branchRow ? branchRow.outstanding / totals.receivable : 1;
  const ageingRows = ageing.map((a, i) => ({
    ...a,
    amount: Math.round(a.amount * scale) + (i === 0 ? addedHere : 0),
  }));

  return {
    sales,
    expenses,
    net,
    margin: sales ? (net / sales) * 100 : 0,
    salesDelta,
    netDelta,
    compareLabel: p.compareLabel,
    receivable,
    overdue,
    customers,
    /** Customers with money past the 60-day credit term. */
    lateCount: customers.filter((c) => c.overdue > 0).length,
    invoices,
    ageingRows,
    gstOutput: gstNov.output + addedTax,
    gstNet: gstNov.net + addedTax,
    addedTaxable,
    addedTax,
    addedCount: added.length,
    highlight: p.now,
  };
}

export const customerBranch: Record<string, Branch> = Object.fromEntries([
  ...topCustomers.map((c) => [c.name, c.branch]),
  ...recentInvoices.map((i) => [i.customer, i.branch]),
]);

export const customerNames = Object.keys(customerBranch).sort();

export function nextInvoiceNo(added: DemoInvoice[]) {
  const last = Math.max(...[...added, ...recentInvoices].map((i) => Number(i.no.replace(/\D/g, ""))));
  return `INV-${last + 1}`;
}

export { months };
