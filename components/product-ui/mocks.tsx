import { Check, FileSpreadsheet, Link2, Mail, Star } from "lucide-react";
import { DeltaChip, SampleBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/** Coded copies of iAccount screens, filled with sample data. */

const kpis = [
  { label: "Cash & bank", value: "₹18,42,350", sub: "cash ₹73,000 · bank ₹17,69,350", border: "border-l-emerald-500" },
  {
    label: "Customers owe you",
    value: "₹42,15,800",
    sub: "net of advances · ₹9,84,200 overdue",
    border: "border-l-sky-500",
    bar: 23,
  },
  {
    label: "You owe suppliers",
    value: "₹27,63,400",
    sub: "net of advances · nothing overdue",
    border: "border-l-violet-500",
  },
  { label: "GST position", value: "₹3,12,640", sub: "net payable this month", border: "border-l-amber-500" },
  {
    label: "Sales",
    value: "₹2,84,60,000",
    sub: "year to date · before GST",
    border: "border-l-emerald-500",
    delta: "18%",
  },
  { label: "Expenses", value: "₹2,21,35,000", sub: "direct and indirect", border: "border-l-amber-500" },
  { label: "Gross profit", value: "₹96,40,000", sub: "33.9% of sales", border: "border-l-emerald-500" },
  {
    label: "Net profit",
    value: "₹63,25,000",
    sub: "22.2% · the bottom line",
    border: "border-l-emerald-500",
    badge: "in profit",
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
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-500" /> {k.badge}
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
        <span className="size-2 rounded-full bg-emerald-300" />
        <span className="ml-2 truncate text-[11px] text-ink-500">{title}</span>
        <SampleBadge className="ml-auto" />
      </div>
      <div className={cn("p-3", bodyClass)}>{children}</div>
    </div>
  );
}

export function MonthBarsMini() {
  const v = [29.4, 31.2, 33.8, 34.6, 36.1, 38.9, 37.2, 43.4];
  const m = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  return (
    <div className="rounded-xl border border-line bg-white p-3">
      <p className="text-[10px] font-semibold tracking-wide text-ink-500 uppercase">Income, month by month</p>
      <div className="mt-2 flex h-20 items-end gap-1.5" aria-hidden>
        {v.map((x, i) => (
          <span
            key={m[i]}
            className={cn("flex-1 rounded-t", i === 7 ? "bg-emerald-500" : "bg-brand-300")}
            style={{ height: `${(x / 43.4) * 100}%` }}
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

export function NeedsAttentionMini() {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-rose-100 bg-white p-2.5">
      <span className="mt-1 size-2 shrink-0 rounded-full bg-rose-500" />
      <p className="text-[11px] text-ink-700">
        <span className="font-semibold text-ink-900">Needs attention · 1</span> The Balance Sheet does not tally.{" "}
        <span className="rounded bg-rose-50 px-1 text-[9px] font-bold text-rose-700">CRITICAL</span>
      </p>
    </div>
  );
}

export function InvoiceListMini() {
  const rows = [
    { no: "INV/26-27/0415", party: "Kaveri Builders", amt: "₹2,36,000", status: "Draft", eway: "Needed" },
    { no: "INV/26-27/0414", party: "Patel Agro Industries", amt: "₹88,500", status: "Posted", eway: "—" },
    { no: "INV/26-27/0413", party: "Ganga Fabricators", amt: "₹1,47,500", status: "Posted", eway: "Added" },
    { no: "INV/26-27/0412", party: "Om Sai Traders", amt: "₹1,18,000", status: "Posted", eway: "Added" },
  ];
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <div key={r.no} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 text-[11px]">
          <span className="w-24 shrink-0 font-mono text-ink-500">{r.no.slice(-4)}</span>
          <span className="min-w-0 flex-1 truncate font-medium text-ink-900">{r.party}</span>
          <span className="tabular font-semibold text-ink-900">{r.amt}</span>
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold",
              r.status === "Draft" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700",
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
    { n: "Balance Sheet", c: "BS", star: true },
    { n: "Profit & Loss", c: "PL", star: true },
    { n: "GSTR-1", c: "GT" },
    { n: "Ledger Ageing", c: "OA" },
    { n: "Cash Flow", c: "WF" },
    { n: "Payment Cycle", c: "OY" },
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
            <span className="font-mono text-[9px] text-ink-500">{r.c}</span>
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
    { n: "GSTR-2B match", s: "5 of 7 matched", ok: false },
    { n: "TDS report", s: "Ready", ok: true },
  ];
  return (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i.n} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[11px]">
          <span className="font-semibold text-ink-900">{i.n}</span>
          <span
            className={cn("inline-flex items-center gap-1 font-medium", i.ok ? "text-emerald-700" : "text-amber-700")}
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
      <p className="text-[11px] font-semibold text-ink-900">PQ/26-27/0087 · ₹2,40,000</p>
      <ol className="mt-2 flex items-center gap-1">
        {levels.map((l, i) => (
          <li key={l} className="flex flex-1 items-center gap-1">
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-bold",
                i < 3 ? "bg-emerald-500 text-white" : "bg-brand-100 text-brand-700",
              )}
            >
              {i < 3 ? <Check className="size-3" aria-hidden /> : i + 1}
            </span>
            {i < levels.length - 1 && (
              <span className={cn("h-0.5 flex-1 rounded", i < 2 ? "bg-emerald-400" : "bg-line")} />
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
