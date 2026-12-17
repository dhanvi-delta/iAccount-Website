"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Landmark,
  Plus,
  Search,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { DeltaChip } from "@/components/ui/primitives";
import {
  bankAccounts,
  bankTransactions,
  gstNov,
  monthlyCash,
  monthlyExpenses,
  monthlySales,
  months,
  otherCustomers,
  otherSuppliers,
  profitBridge,
  topSuppliers,
  totals,
  type DemoInvoice,
} from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr } from "@/lib/format";
import { CashLine, SalesExpenseChart, SegmentBar } from "./charts";
import { invoiceTax, invoiceTotal, periodLabels, type Figures, type Period, type View } from "./model";

const rs = (n: number) => inr(n, { paise: false });

type Common = {
  f: Figures;
  period: Period;
  go: (v: View) => void;
  ask: () => void;
  newInvoice: () => void;
};

/* ---------------- building blocks ---------------- */

/** Outstanding vs past due, and who to chase: fills the ageing card on wide screens. */
function ReceivableSummary({ f, onOpen }: { f: Figures; onOpen: () => void }) {
  const share = f.receivable ? Math.round((f.overdue / f.receivable) * 100) : 0;
  const late = f.lateCount;
  return (
    <>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-surface p-3">
          <p className="text-xs text-ink-500">Outstanding</p>
          <p className="tabular mt-1 font-semibold text-ink-900">{rs(f.receivable)}</p>
        </div>
        <div className="rounded-xl bg-rose-50 p-3">
          <p className="text-xs text-rose-700">Past due · {share}%</p>
          <p className="tabular mt-1 font-semibold text-rose-700">{rs(f.overdue)}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-line px-3 py-2.5 text-left text-sm text-ink-700 hover:border-brand-300"
      >
        <span>
          {late ? (
            <>
              <strong className="text-ink-900">
                {late} customer{late > 1 ? "s" : ""}
              </strong>{" "}
              past 60 days
            </>
          ) : (
            "Nobody is past due"
          )}
        </span>
        <span className="flex shrink-0 items-center gap-1 font-semibold text-brand-700">
          Follow up <ArrowRight className="size-3.5" aria-hidden />
        </span>
      </button>
    </>
  );
}

function Card({
  title,
  action,
  children,
  className,
  tour,
}: {
  title?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  tour?: string;
}) {
  return (
    <section data-tour={tour} className={cn("rounded-2xl border border-line bg-white p-4 sm:p-5", className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h3 className="text-sm font-semibold text-ink-900">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function Kpi({
  label,
  value,
  sub,
  delta,
  down,
  tone,
  onClick,
  className,
}: {
  label: string;
  value: string;
  sub?: string;
  delta?: string;
  down?: boolean;
  tone: "teal" | "leaf" | "sky" | "violet" | "amber" | "rose";
  onClick?: () => void;
  className?: string;
}) {
  const border = {
    teal: "border-l-brand-500",
    leaf: "border-l-accent-500",
    sky: "border-l-sky-500",
    violet: "border-l-violet-500",
    amber: "border-l-amber-500",
    rose: "border-l-rose-500",
  }[tone];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        "group rounded-2xl border border-line border-l-4 bg-white p-3.5 text-left transition",
        border,
        className,
        onClick && "hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(11_125_137/0.6)]",
      )}
    >
      <p className="flex items-center justify-between text-[11px] font-semibold tracking-wide text-ink-500 uppercase">
        {label}
        {onClick && <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />}
      </p>
      <p className="tabular mt-1 text-lg font-bold text-ink-900 sm:text-xl">{value}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        {delta && <DeltaChip value={delta} down={down} />}
        {sub && <span className="text-[11px] text-ink-500">{sub}</span>}
      </div>
    </button>
  );
}

function Table({ cols, rows, align }: { cols: string[]; rows: React.ReactNode[][]; align?: ("l" | "r")[] }) {
  return (
    <>
      {/* Phones: one simple card per row, so no column slides off the screen */}
      <ul className="divide-y divide-line/70 sm:hidden">
        {rows.map((r, ri) => (
          <li key={ri} className="py-3">
            <div className="text-[15px] font-medium text-ink-900">{r[0]}</div>
            <dl className={cn("mt-2 grid gap-x-3 gap-y-2", r.length > 3 ? "grid-cols-3" : "grid-cols-2")}>
              {r.slice(1).map((cell, i) => (
                <div key={i}>
                  <dt className="text-xs text-ink-500">{cols[i + 1]}</dt>
                  <dd className="tabular text-sm text-ink-800">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] tracking-wide text-ink-500 uppercase">
              {cols.map((c, i) => (
                <th key={c} className={cn("px-3 py-2 font-semibold", align?.[i] === "r" && "text-right")}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-line/70 last:border-0 hover:bg-surface">
                {r.map((cell, i) => (
                  <td key={i} className={cn("tabular px-3 py-2.5 text-ink-800", align?.[i] === "r" && "text-right")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const statusChip: Record<DemoInvoice["status"], string> = {
  Paid: "bg-brand-50 text-brand-700",
  Unpaid: "bg-amber-50 text-amber-800",
  Overdue: "bg-rose-50 text-rose-700",
};

function Status({ s }: { s: DemoInvoice["status"] }) {
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", statusChip[s])}>{s}</span>;
}

export function ViewHeader({ title, sub, actions }: { title: string; sub: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">{title}</h2>
        <p className="text-sm text-ink-500">{sub}</p>
      </div>
      {actions}
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

export function DashboardView({ f, period, go, ask, newInvoice }: Common) {
  const growth = Math.round((monthlySales[7] / monthlySales[0] - 1) * 100);
  // Phones show the four key figures first; the other four open on request.
  const [allKpis, setAllKpis] = useState(false);
  const more = allKpis ? undefined : "max-sm:hidden";
  return (
    <div>
      <ViewHeader
        title="Good afternoon, Demo user"
        sub={`${periodLabels[period]} · figures before GST · dummy data`}
        actions={
          <button
            type="button"
            onClick={newInvoice}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Plus className="size-4" aria-hidden /> New invoice
          </button>
        }
      />

      <div data-tour="kpis" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi
          label="Sales"
          value={rs(f.sales)}
          delta={`${Math.abs(f.salesDelta).toFixed(0)}%`}
          down={f.salesDelta < 0}
          sub={f.compareLabel}
          tone="teal"
          onClick={() => go("invoices")}
        />
        <Kpi
          label="Receivables"
          value={rs(f.receivable)}
          sub={`${rs(f.overdue)} past due`}
          tone="rose"
          onClick={() => go("receivables")}
        />
        <Kpi
          label="Cash & bank"
          value={rs(totals.cashAndBank)}
          sub={`${bankAccounts.length} accounts`}
          tone="sky"
          onClick={() => go("banking")}
        />
        <Kpi
          label="GST to pay (Nov)"
          value={rs(f.gstNet)}
          sub="GSTR-3B summary"
          tone="amber"
          onClick={() => go("gst")}
        />
        <Kpi
          label="Net profit"
          value={rs(f.net)}
          delta={`${Math.abs(f.netDelta).toFixed(0)}%`}
          down={f.netDelta < 0}
          sub={`${f.margin.toFixed(1)}% margin`}
          tone="leaf"
          onClick={() => go("reports")}
          className={more}
        />
        <Kpi label="Expenses" value={rs(f.expenses)} sub="direct + indirect" tone="amber" className={more} />
        <Kpi
          label="Payables"
          value={rs(totals.payable)}
          sub="nothing past due"
          tone="violet"
          onClick={() => go("payables")}
          className={more}
        />
        <Kpi
          label="Invoices this month"
          value={String(gstNov.b2bInvoices + gstNov.b2cInvoices + f.addedCount)}
          sub="B2B + B2C"
          tone="teal"
          onClick={() => go("invoices")}
          className={more}
        />
      </div>
      <button
        type="button"
        onClick={() => setAllKpis((v) => !v)}
        aria-expanded={allKpis}
        className="mt-3 w-full rounded-xl border border-line bg-white py-2.5 text-sm font-semibold text-brand-700 sm:hidden"
      >
        {allKpis ? "Show fewer figures" : "Show 4 more figures"}
      </button>

      <button
        type="button"
        onClick={ask}
        data-tour="insight"
        className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-accent-200 bg-linear-to-r from-accent-50 to-white p-4 text-left hover:border-accent-300"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-600 text-white">
          <Sparkles className="size-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1 text-sm text-ink-800">
          <strong>GroNiq AI insight:</strong> sales are up {growth}% since April and November was your best month.{" "}
          {f.lateCount
            ? `${f.lateCount} customer${f.lateCount > 1 ? "s hold" : " holds"} ${rs(f.overdue)} of past-due money.`
            : "Nobody is past due."}
        </span>
        <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-accent-700 sm:inline-flex">
          Ask a question <ArrowRight className="size-4" aria-hidden />
        </span>
      </button>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card
          tour="chart"
          title="Sales vs expenses, ₹ lakh"
          action={
            <span className="flex items-center gap-3 text-[11px] text-ink-600">
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-sm bg-brand-600" /> Sales
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-sm bg-accent-500" /> Expenses
              </span>
            </span>
          }
        >
          <SalesExpenseChart
            labels={months}
            sales={monthlySales.map((v, i) => (i === 7 ? Number((v + f.addedTaxable / 100000).toFixed(1)) : v))}
            expenses={monthlyExpenses}
            highlight={f.highlight}
          />
        </Card>
        <Card title="Receivables by age" action={<LinkBtn onClick={() => go("receivables")}>Open</LinkBtn>}>
          <SegmentBar
            parts={f.ageingRows.map((a, i) => ({
              label: a.bucket,
              value: a.amount,
              color: ["bg-brand-400", "bg-brand-600", "bg-amber-400", "bg-rose-500"][i],
            }))}
          />
          <ul className="mt-4 space-y-2.5">
            {f.ageingRows.map((a, i) => (
              <li key={a.bucket} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-700">
                  <span
                    className={cn(
                      "size-2.5 rounded-sm",
                      ["bg-brand-400", "bg-brand-600", "bg-amber-400", "bg-rose-500"][i],
                    )}
                  />
                  {a.bucket}
                </span>
                <span className="tabular font-semibold text-ink-900">{rs(a.amount)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink-500">Credit terms 60 days. Older than that is past due.</p>
          <ReceivableSummary f={f} onOpen={() => go("receivables")} />
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Follow up these customers" action={<LinkBtn onClick={ask}>Ask GroNiq AI</LinkBtn>}>
          {f.customers.length ? (
            <Table
              cols={["Customer", "Branch", "Outstanding", "Past due"]}
              align={["l", "l", "r", "r"]}
              rows={f.customers.map((c) => [
                <span key="n" className="font-medium text-ink-900">
                  {c.name}
                </span>,
                c.branch,
                rs(c.outstanding),
                c.overdue ? (
                  <span key="o" className="font-semibold text-rose-600">
                    {rs(c.overdue)}
                  </span>
                ) : (
                  "—"
                ),
              ])}
            />
          ) : (
            <p className="text-sm text-ink-500">No big balances in this branch.</p>
          )}
        </Card>
        <Card title="Cash & bank, month-end" action={<LinkBtn onClick={() => go("banking")}>Open</LinkBtn>}>
          <CashLine labels={months} values={monthlyCash} />
          <p className="mt-2 text-sm text-ink-600">
            Today: <strong className="tabular text-ink-900">{rs(totals.cashAndBank)}</strong>
          </p>
        </Card>
      </div>
    </div>
  );
}

function LinkBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap text-brand-700 hover:underline"
    >
      {children} <ArrowRight className="size-3.5" aria-hidden />
    </button>
  );
}

/* ---------------- Sales invoices ---------------- */

export function InvoicesView({ f, newInvoice }: Common) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"All" | DemoInvoice["status"]>("All");
  const rows = useMemo(
    () =>
      f.invoices.filter(
        (i) =>
          (tab === "All" || i.status === tab) &&
          (q === "" || `${i.no} ${i.customer}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [f.invoices, q, tab],
  );
  return (
    <div>
      <ViewHeader
        title="Sales invoices"
        sub="GST invoices post straight to the ledger"
        actions={
          <button
            type="button"
            data-tour="new-invoice"
            onClick={newInvoice}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Plus className="size-4" aria-hidden /> New invoice
          </button>
        }
      />
      <div className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
        {[
          { l: "Outstanding", v: rs(f.receivable) },
          { l: "Due in 30 days", v: rs(f.ageingRows[1].amount), tone: "text-amber-700" },
          { l: "Past due", v: rs(f.overdue), tone: "text-rose-600" },
          { l: "Raised this month", v: String(gstNov.b2bInvoices + gstNov.b2cInvoices + f.addedCount) },
          { l: "Avg. days to get paid", v: "48 days" },
        ].map((x) => (
          <div key={x.l} className="bg-white p-3">
            <p className="text-[11px] text-ink-500">{x.l}</p>
            <p className={cn("tabular font-bold text-ink-900", x.tone)}>{x.v}</p>
          </div>
        ))}
      </div>
      <Card>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {(["All", "Unpaid", "Overdue", "Paid"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                tab === t ? "bg-ink-900 text-white" : "bg-surface text-ink-700 hover:bg-line",
              )}
            >
              {t}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm">
            <Search className="size-4 text-ink-500" aria-hidden />
            <span className="sr-only">Search invoices</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search invoice or customer"
              className="w-44 bg-transparent outline-none placeholder:text-ink-500"
            />
          </label>
        </div>
        <Table
          cols={["Invoice", "Date", "Customer", "Branch", "GST", "Amount", "E-way", "Status"]}
          align={["l", "l", "l", "l", "r", "r", "l", "l"]}
          rows={rows.map((i) => [
            <span key="no" className="font-mono text-xs text-ink-700">
              {i.no}
            </span>,
            i.date,
            <span key="c" className="font-medium text-ink-900">
              {i.customer}
            </span>,
            i.branch,
            rs(invoiceTax(i)),
            <span key="a" className="font-semibold">
              {rs(invoiceTotal(i))}
            </span>,
            <span
              key="e"
              className={cn("text-xs", i.eway === "Pending" ? "font-semibold text-amber-700" : "text-ink-500")}
            >
              {i.eway}
            </span>,
            <Status key="s" s={i.status} />,
          ])}
        />
        <p className="mt-3 text-xs text-ink-500">
          Showing {rows.length} recent invoices. The full product keeps drafts, cancelled invoices and the linked order
          and dispatch.
        </p>
      </Card>
    </div>
  );
}

/* ---------------- Receivables ---------------- */

export function ReceivablesView({ f, ask }: Common) {
  return (
    <div>
      <ViewHeader title="Receivables" sub="Who owes you, and since when" />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi label="Receivables" value={rs(f.receivable)} tone="teal" />
        <Kpi label="Past due" value={rs(f.overdue)} tone="rose" />
        <Kpi label="Customers" value={String(totals.customers)} tone="sky" />
        <Kpi label="Credit terms" value="60 days" tone="violet" />
      </div>
      <Card className="mt-4" title="Ageing">
        <SegmentBar
          parts={f.ageingRows.map((a, i) => ({
            label: a.bucket,
            value: a.amount,
            color: ["bg-brand-400", "bg-brand-600", "bg-amber-400", "bg-rose-500"][i],
          }))}
        />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {f.ageingRows.map((a) => (
            <div key={a.bucket} className="rounded-xl bg-surface p-3">
              <p className="text-xs text-ink-500">{a.bucket}</p>
              <p className="tabular font-bold text-ink-900">{rs(a.amount)}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card
        className="mt-4"
        title="Largest balances"
        action={<LinkBtn onClick={ask}>Ask GroNiq AI who to call</LinkBtn>}
      >
        <Table
          cols={["Customer", "Branch", "Outstanding", "Past due", "Oldest bill"]}
          align={["l", "l", "r", "r", "r"]}
          rows={[
            ...f.customers.map((c) => [
              <span key="n" className="font-medium text-ink-900">
                {c.name}
              </span>,
              c.branch,
              rs(c.outstanding),
              c.overdue ? (
                <span key="o" className="font-semibold text-rose-600">
                  {rs(c.overdue)}
                </span>
              ) : (
                "—"
              ),
              `${c.oldestDays} days`,
            ]),
            ...(f.customers.length === 5
              ? [
                  [
                    <span key="x" className="text-ink-500">
                      {otherCustomers.count} other customers
                    </span>,
                    "—",
                    rs(otherCustomers.outstanding),
                    "—",
                    "—",
                  ],
                ]
              : []),
          ]}
        />
      </Card>
    </div>
  );
}

/* ---------------- Payables ---------------- */

export function PayablesView({}: Common) {
  return (
    <div>
      <ViewHeader title="Payables" sub="What you owe suppliers, by due date" />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi label="Payables" value={rs(totals.payable)} tone="violet" />
        <Kpi label="Past due" value="Nothing" tone="leaf" />
        <Kpi label="Due this week" value={rs(totals.payableDueThisWeek)} tone="amber" />
        <Kpi label="Suppliers" value={String(totals.suppliers)} tone="sky" />
      </div>
      <Card className="mt-4" title="Next payments">
        <ul className="space-y-3">
          {[...topSuppliers]
            .sort((a, b) => a.dueInDays - b.dueInDays)
            .map((s) => (
              <li key={s.name} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3">
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-lg",
                    s.dueInDays <= 7 ? "bg-amber-50 text-amber-700" : "bg-surface text-ink-600",
                  )}
                >
                  <Clock className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-ink-900">{s.name}</span>
                  <span className="text-xs text-ink-500">Due in {s.dueInDays} days · needs 4-level approval</span>
                </span>
                <span className="tabular font-semibold text-ink-900">{rs(s.payable)}</span>
              </li>
            ))}
          <li className="flex items-center justify-between rounded-xl bg-surface p-3 text-sm text-ink-600">
            {otherSuppliers.count} other suppliers{" "}
            <span className="tabular font-semibold">{rs(otherSuppliers.payable)}</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}

/* ---------------- Banking ---------------- */

export function BankingView({}: Common) {
  const [match, setMatch] = useState<"idle" | "matching" | "done">("idle");
  const reconciled = (i: number) => i < 4 || match === "done";
  const runMatch = () => {
    setMatch("matching");
    setTimeout(() => setMatch("done"), 1400);
  };
  return (
    <div>
      <ViewHeader title="Cash & bank" sub="Balances, movement and reconciliation" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {bankAccounts.map((b) => (
          <div key={b.name} className="rounded-2xl border border-line bg-white p-4">
            <span className="coin size-9">
              <Landmark className="size-4" aria-hidden />
            </span>
            <p className="mt-3 text-sm text-ink-600">{b.name}</p>
            <p className="tabular text-xl font-bold text-ink-900">{rs(b.balance)}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.2fr]">
        <Card title="Cash & bank at month-end, ₹ lakh">
          <CashLine labels={months} values={monthlyCash} />
        </Card>
        <Card
          title="Recent transactions"
          action={
            match === "done" ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                <CheckCircle2 className="size-3.5" aria-hidden /> All matched
              </span>
            ) : (
              <button
                type="button"
                onClick={runMatch}
                disabled={match === "matching"}
                className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-70"
              >
                {match === "matching" ? "Matching with bank statement…" : "2 pending · Match now"}
              </button>
            )
          }
        >
          <Table
            cols={["Date", "Details", "Bank", "Amount", "Reconciled"]}
            align={["l", "l", "l", "r", "l"]}
            rows={bankTransactions.map((t, i) => [
              t.date,
              t.text,
              t.account,
              <span key="a" className={cn("font-semibold", t.amount < 0 ? "text-rose-600" : "text-brand-700")}>
                {t.amount < 0 ? "−" : "+"}
                {rs(Math.abs(t.amount))}
              </span>,
              reconciled(i) ? (
                <span key="r" className="inline-flex items-center gap-1 text-xs text-brand-700">
                  <CheckCircle2 className="size-3.5" aria-hidden /> Yes
                </span>
              ) : (
                <span key="r" className="text-xs font-semibold text-amber-700">
                  Pending
                </span>
              ),
            ])}
          />
        </Card>
      </div>
    </div>
  );
}

/* ---------------- GST ---------------- */

export function GstView({ f }: Common) {
  const twoBTotal = gstNov.twoB.matched + gstNov.twoB.differs + gstNov.twoB.missingInBooks + gstNov.twoB.missingIn2B;
  return (
    <div>
      <ViewHeader title="GST returns" sub="November 2026 · from your posted vouchers" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Kpi
          label="Output tax"
          value={rs(f.gstOutput)}
          sub={f.addedTax ? `incl. ${rs(f.addedTax)} from your new invoices` : "on sales"}
          tone="teal"
        />
        <Kpi label="Input credit" value={rs(gstNov.credit)} sub="on purchases" tone="leaf" />
        <Kpi label="Net to pay" value={rs(f.gstNet)} sub="GSTR-3B" tone="amber" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card title="GSTR-3B summary">
          <Table
            cols={["Tax", "Output", "Credit", "Net"]}
            align={["l", "r", "r", "r"]}
            rows={gstNov.rows.map((r) => [r.tax, rs(r.output), rs(r.credit), <strong key="n">{rs(r.net)}</strong>])}
          />
          {f.addedTax > 0 && (
            <p className="mt-2 text-xs text-ink-500">
              Plus {rs(f.addedTax)} output tax from invoices you raised in this demo.
            </p>
          )}
        </Card>
        <Card title="GSTR-2B reconciliation">
          <SegmentBar
            parts={[
              { label: "Matched", value: gstNov.twoB.matched, color: "bg-brand-500" },
              { label: "Differs", value: gstNov.twoB.differs, color: "bg-amber-400" },
              { label: "Missing in books", value: gstNov.twoB.missingInBooks, color: "bg-rose-500" },
              { label: "Missing in 2B", value: gstNov.twoB.missingIn2B, color: "bg-violet-500" },
            ]}
          />
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <li className="rounded-xl bg-brand-50 p-3 text-brand-800">
              <strong className="tabular">{gstNov.twoB.matched}</strong> matched
            </li>
            <li className="rounded-xl bg-amber-50 p-3 text-amber-800">
              <strong className="tabular">{gstNov.twoB.differs}</strong> amount differs
            </li>
            <li className="rounded-xl bg-rose-50 p-3 text-rose-800">
              <strong className="tabular">{gstNov.twoB.missingInBooks}</strong> missing in books
            </li>
            <li className="rounded-xl bg-violet-50 p-3 text-violet-800">
              <strong className="tabular">{gstNov.twoB.missingIn2B}</strong> missing in 2B
            </li>
          </ul>
          <p className="mt-3 text-xs text-ink-500">
            {twoBTotal} supplier invoices checked against your purchase bills.
          </p>
        </Card>
      </div>
      <Card className="mt-4" title="GSTR-1">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { l: "B2B invoices", v: String(gstNov.b2bInvoices + f.addedCount) },
            { l: "B2C invoices", v: String(gstNov.b2cInvoices) },
            { l: "Credit notes", v: "4" },
            { l: "Status", v: "Ready to file" },
          ].map((x) => (
            <div key={x.l} className="rounded-xl bg-surface p-3">
              <p className="text-xs text-ink-500">{x.l}</p>
              <p className="tabular font-bold text-ink-900">{x.v}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Reports ---------------- */

const reportTiles: { name: string; group: string; to?: View | "pl" }[] = [
  { name: "Profit & loss", group: "Statements", to: "pl" },
  { name: "Balance sheet", group: "Statements" },
  { name: "Trial balance", group: "Statements" },
  { name: "Cash flow", group: "Statements", to: "banking" },
  { name: "Receivables ageing", group: "Parties", to: "receivables" },
  { name: "Payables ageing", group: "Parties", to: "payables" },
  { name: "GSTR-1", group: "GST", to: "gst" },
  { name: "GSTR-3B", group: "GST", to: "gst" },
  { name: "Sales register", group: "Registers", to: "invoices" },
  { name: "Purchase register", group: "Registers" },
  { name: "Day book", group: "Books" },
  { name: "TDS report", group: "Tax" },
];

export function ReportsView({ go }: Common) {
  const [open, setOpen] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const tiles = reportTiles.filter((r) => `${r.name} ${r.group}`.toLowerCase().includes(q.toLowerCase()));
  const [note, setNote] = useState<string | null>(null);
  return (
    <div>
      <ViewHeader title="Reports" sub="A few of the 160+ reports in GroNiq" />
      {open === "pl" ? (
        <Card
          title="Profit & loss · year to date"
          action={
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              ← All reports
            </button>
          }
        >
          <Table
            cols={["Head", "₹"]}
            align={["l", "r"]}
            rows={profitBridge.map((b) => [
              <span key="h" className={b.kind === "total" ? "font-bold text-ink-900" : "pl-4 text-ink-700"}>
                {b.label}
              </span>,
              <span key="v" className={b.kind === "total" ? "font-bold" : "text-rose-600"}>
                {b.kind === "minus" ? "(" : ""}
                {rs(Math.abs(b.value) * 100000)}
                {b.kind === "minus" ? ")" : ""}
              </span>,
            ])}
          />
          <p className="mt-3 text-xs text-ink-500">
            Dummy figures. Ties to the dashboard: net profit {rs(totals.netProfit)}.
          </p>
        </Card>
      ) : (
        <>
          <label className="mb-4 flex max-w-sm items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-sm">
            <Search className="size-4 text-ink-500" aria-hidden />
            <span className="sr-only">Search reports</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search reports, e.g. GST"
              className="w-full bg-transparent outline-none placeholder:text-ink-500"
            />
          </label>
          {tiles.length === 0 && <p className="text-sm text-ink-500">No report called “{q}” in this demo.</p>}
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {tiles.map((r) => (
              <li key={r.name}>
                <button
                  type="button"
                  onClick={() => {
                    if (r.to === "pl") setOpen("pl");
                    else if (r.to) go(r.to);
                    else setNote(r.name);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-4 text-left hover:border-brand-300"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <FileText className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-ink-900">{r.name}</span>
                    <span className="text-xs text-ink-500">{r.group}</span>
                  </span>
                  <ArrowRight className="size-4 text-ink-500" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          {note && (
            <p
              role="status"
              className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
            >
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              {note} is part of GroNiq. In this sample demo, try Profit & loss, the ageing reports, GST or Cash flow.
            </p>
          )}
        </>
      )}
    </div>
  );
}
