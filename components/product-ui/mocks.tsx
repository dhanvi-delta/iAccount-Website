import { Check, FileSpreadsheet, Link2, Mail, Star } from "lucide-react";
import { DeltaChip, SampleBadge } from "@/components/ui/primitives";
import { bankAccounts, gstNov, monthlySales, months, recentInvoices, totals } from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr } from "@/lib/format";

/** Coded product screens, filled with dummy data from content/demo-data.ts. */

const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const kpis = [
  {
    label: "Cash & bank",
    value: inr(totals.cashAndBank, { paise: false }),
    sub: `${bankAccounts.length} accounts · cash ${inr(totals.cash, { paise: false })}`,
    border: "border-l-accent-500",
  },
  {
    label: "Receivables",
    value: inr(totals.receivable, { paise: false }),
    sub: `${inr(totals.overdue, { paise: false })} past due`,
    border: "border-l-sky-500",
    bar: Math.round((totals.overdue / totals.receivable) * 100),
  },
  {
    label: "Payables",
    value: inr(totals.payable, { paise: false }),
    sub: "nothing past due",
    border: "border-l-violet-500",
  },
  {
    label: "GST to pay (Nov)",
    value: inr(gstNov.net, { paise: false }),
    sub: "output less input credit",
    border: "border-l-amber-500",
  },
  {
    label: "Sales, year to date",
    value: inr(totals.salesYtd, { paise: false }),
    sub: "before GST",
    border: "border-l-accent-500",
    delta: totals.salesGrowthVsLastYear,
  },
  {
    label: "Expenses, year to date",
    value: inr(totals.expensesYtd, { paise: false }),
    sub: "direct and indirect",
    border: "border-l-amber-500",
  },
  {
    label: "Gross profit",
    value: inr(totals.grossProfit, { paise: false }),
    sub: `${pct(totals.grossProfit, totals.salesYtd)} of sales`,
    border: "border-l-accent-500",
  },
  {
    label: "Net profit",
    value: inr(totals.netProfit, { paise: false }),
    sub: `${pct(totals.netProfit, totals.salesYtd)} of sales`,
    border: "border-l-accent-500",
    badge: "on track",
  },
];

export function KpiGrid({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-2.5 lg:grid-cols-4", className)}>
      {kpis.slice(0, count).map((k) => (
        <div key={k.label} className={cn("rounded-xl border border-line border-l-4 bg-white p-3", k.border)}>
          <p className="truncate text-[10px] font-semibold tracking-wide text-ink-500 uppercase">{k.label}</p>
          <p className="tabular mt-1 truncate text-[15px] font-bold text-ink-900">{k.value}</p>
          {k.bar !== undefined && (
            <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-sky-100">
              <span className="block h-full rounded-full bg-rose-500" style={{ width: `${k.bar}%` }} />
            </span>
          )}
          <p className="mt-1 truncate text-[10.5px] text-ink-500">{k.sub}</p>
          {k.delta && <DeltaChip value={k.delta} className="mt-1.5" />}
          {k.badge && (
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
              <span className="size-1.5 rounded-full bg-brand-500" /> {k.badge}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function AppWindow({
  title,
  children,
  className,
  bodyClass,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_50px_-28px_rgb(17_24_39/0.35)]",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
        <span className="size-2 rounded-full bg-rose-300" />
        <span className="size-2 rounded-full bg-amber-300" />
        <span className="size-2 rounded-full bg-accent-300" />
        <span className="ml-2 truncate text-[11px] text-ink-500">{title}</span>
        <SampleBadge className="ml-auto" />
      </div>
      <div className={cn("p-3", bodyClass)}>{children}</div>
    </div>
  );
}

export function MonthBarsMini() {
  const v = monthlySales;
  const m = months;
  const max = Math.max(...v);
  return (
    <div className="rounded-xl border border-line bg-white p-3">
      <p className="text-[10px] font-semibold tracking-wide text-ink-500 uppercase">Sales, month by month (₹ lakh)</p>
      <div className="mt-2 flex h-20 items-end gap-1.5" aria-hidden>
        {v.map((x, i) => (
          <span
            key={m[i]}
            className={cn("flex-1 rounded-t", x === max ? "bg-accent-500" : "bg-brand-300")}
            style={{ height: `${(x / max) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex gap-1.5 text-[9px] text-ink-500" aria-hidden>
        {m.map((x) => (
          <span key={x} className="flex-1 text-center">
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

export function InsightMini() {
  const growth = Math.round((monthlySales[monthlySales.length - 1] / monthlySales[0] - 1) * 100);
  return (
    <div className="flex items-start gap-2 rounded-xl border border-accent-100 bg-white p-2.5">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-accent-700 text-[10px] text-white">
        ✦
      </span>
      <p className="text-[11px] text-ink-700">
        <span className="font-semibold text-ink-900">GroNiq AI insight:</span> sales are up {growth}% since April.
        November was your best month.
      </p>
    </div>
  );
}

export function InvoiceListMini() {
  const rows = recentInvoices.slice(0, 4).map((r) => ({
    no: r.no,
    party: r.customer,
    amt: inr(Math.round(r.taxable * (1 + r.gstRate / 100)), { paise: false }),
    status: r.status,
  }));
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <div key={r.no} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 text-[11px]">
          <span className="w-16 shrink-0 font-mono text-ink-500">{r.no}</span>
          <span className="min-w-0 flex-1 truncate font-medium text-ink-900">{r.party}</span>
          <span className="tabular font-semibold text-ink-900">{r.amt}</span>
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold",
              r.status === "Paid"
                ? "bg-brand-50 text-brand-700"
                : r.status === "Overdue"
                  ? "bg-rose-50 text-rose-700"
                  : "bg-amber-50 text-amber-800",
            )}
          >
            {r.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ReportCenterMini() {
  const reports = [
    { n: "Balance sheet", c: "Statement", star: true },
    { n: "Profit & loss", c: "Statement", star: true },
    { n: "GSTR-1", c: "GST" },
    { n: "Receivables ageing", c: "Parties" },
    { n: "Cash flow", c: "Statement" },
    { n: "Payment cycle", c: "Parties" },
  ];
  return (
    <div>
      <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
        {["All 160+", "Accounts", "GST", "Ready-made", "My reports"].map((t, i) => (
          <span
            key={t}
            className={cn("rounded-full px-2 py-0.5", i === 0 ? "bg-brand-600 text-white" : "bg-white text-ink-600")}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {reports.map((r) => (
          <div key={r.n} className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-[11px]">
            {r.star ? (
              <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden />
            ) : (
              <span className="size-3" />
            )}
            <span className="flex-1 truncate font-medium text-ink-800">{r.n}</span>
            <span className="text-[9px] text-ink-500">{r.c}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 text-[10px] text-ink-600">
        <span className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5">
          <Link2 className="size-3" aria-hidden /> Share link
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5">
          <Mail className="size-3" aria-hidden /> Schedule mail
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5">
          <FileSpreadsheet className="size-3" aria-hidden /> Excel / PDF
        </span>
      </div>
    </div>
  );
}

export function GstMini() {
  const items = [
    { n: "GSTR-1", s: "Ready", ok: true },
    { n: "GSTR-3B", s: "Ready", ok: true },
    {
      n: "GSTR-2B match",
      s: `${gstNov.twoB.matched} of ${gstNov.twoB.matched + gstNov.twoB.differs + gstNov.twoB.missingInBooks + gstNov.twoB.missingIn2B} matched`,
      ok: false,
    },
    { n: "TDS report", s: "Ready", ok: true },
  ];
  return (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i.n} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[11px]">
          <span className="font-semibold text-ink-900">{i.n}</span>
          <span
            className={cn("inline-flex items-center gap-1 font-medium", i.ok ? "text-brand-700" : "text-amber-700")}
          >
            {i.ok && <Check className="size-3" aria-hidden />} {i.s}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ApprovalsMini() {
  const levels = ["Team Leader", "Taxation", "Account HOD", "Treasury"];
  return (
    <div>
      <p className="text-[11px] font-semibold text-ink-900">PQ-0112 · ₹3,20,000</p>
      <ol className="mt-2 flex items-center gap-1">
        {levels.map((l, i) => (
          <li key={l} className="flex flex-1 items-center gap-1">
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-bold",
                i < 3 ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-700",
              )}
            >
              {i < 3 ? <Check className="size-3" aria-hidden /> : i + 1}
            </span>
            {i < levels.length - 1 && (
              <span className={cn("h-0.5 flex-1 rounded", i < 2 ? "bg-brand-400" : "bg-line")} />
            )}
          </li>
        ))}
      </ol>
      <div className="mt-1.5 flex justify-between text-[9.5px] text-ink-500">
        {["Team Leader", "Taxation", "HOD", "Treasury"].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}
