"use client";

import { m, AnimatePresence } from "motion/react";
import { Check, Pause, Play } from "lucide-react";
import { DeltaChip, SampleBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { useAutoStep } from "@/lib/hooks";

const steps = [
  { title: "Raise the invoice", text: "A GST sales invoice with bill-to, ship-to and e-way details." },
  { title: "It posts itself", text: "Post once. The double entry is written for you, debit equal to credit." },
  { title: "Trial balance moves", text: "Customer, sales and output GST ledgers update the same second." },
  { title: "Reports are ready", text: "P&L, Balance Sheet and GSTR-1 already include it. No month-end rush." },
];

const STEP_MS = 3600;

export function LedgerPosting() {
  const { ref, step, setStep, paused, setPaused, reduce } = useAutoStep(steps.length, STEP_MS, { loopPause: 5200 });

  return (
    <div ref={ref} className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <div>
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => {
                  setStep(i);
                  setPaused(true);
                }}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-colors",
                  i === step ? "border-brand-300 bg-white shadow-sm" : "border-transparent hover:bg-white/70",
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                      i < step
                        ? "bg-accent-600 text-white"
                        : i === step
                          ? "bg-brand-600 text-white"
                          : "bg-line text-ink-600",
                    )}
                  >
                    {i < step ? <Check className="size-3.5" aria-hidden /> : i + 1}
                  </span>
                  <span className="font-semibold text-ink-900">{s.title}</span>
                </span>
                <span className="mt-1 block pl-10 text-sm text-ink-600">{s.text}</span>
                {i === step && !paused && !reduce && (
                  <m.span
                    key={`bar-${step}`}
                    aria-hidden
                    className="absolute bottom-0 left-0 h-0.5 bg-brand-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: (step === steps.length - 1 ? 5200 : STEP_MS) / 1000, ease: "linear" }}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="mt-3 ml-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700"
        >
          {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="relative min-h-[25rem] rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] sm:p-7">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-mono text-xs text-ink-500">INV-1538 · Mehta Agro Foods</p>
          <SampleBadge />
        </div>
        <AnimatePresence mode="wait">
          <m.div
            key={step}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && <Invoice />}
            {step === 1 && <Journal />}
            {step === 2 && <TrialBalance />}
            {step === 3 && <Reports />}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const Row = ({
  l,
  r,
  strong,
  className,
}: {
  l: React.ReactNode;
  r: React.ReactNode;
  strong?: boolean;
  className?: string;
}) => (
  <div className={cn("flex items-center justify-between gap-4 py-2 text-sm", strong && "font-semibold", className)}>
    <span className="text-ink-700">{l}</span>
    <span className="tabular text-ink-900">{r}</span>
  </div>
);

function Invoice() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-surface p-3">
          <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">Bill to</p>
          <p className="mt-1 font-semibold text-ink-900">Mehta Agro Foods</p>
          <p className="text-xs text-ink-500">Gujarat · same as ship to</p>
        </div>
        <div className="rounded-xl bg-surface p-3">
          <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">E-way bill</p>
          <p className="mt-1 inline-flex items-center gap-1 font-semibold text-brand-700">
            <Check className="size-4" aria-hidden /> Details added
          </p>
          <p className="text-xs text-ink-500">Linked: SO → Dispatch → Invoice</p>
        </div>
      </div>
      <div className="mt-4 divide-y divide-line rounded-xl border border-line px-4">
        <Row l="Pump sets, 5 nos." r="₹1,40,000.00" />
        <Row l="CGST 9%" r="₹12,600.00" />
        <Row l="SGST 9%" r="₹12,600.00" />
        <Row l="Grand total" r="₹1,65,200.00" strong />
      </div>
      <div className="mt-5 flex justify-end">
        <span className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Post invoice</span>
      </div>
    </div>
  );
}

function Journal() {
  const lines = [
    { a: "Mehta Agro Foods", dr: "1,65,200.00", cr: "" },
    { a: "Sales A/c", dr: "", cr: "1,40,000.00" },
    { a: "Output CGST", dr: "", cr: "12,600.00" },
    { a: "Output SGST", dr: "", cr: "12,600.00" },
  ];
  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-sm">
          <thead className="bg-surface text-[11px] tracking-wide text-ink-500 uppercase">
            <tr>
              <th className="px-4 py-2 text-left font-semibold">Ledger</th>
              <th className="px-4 py-2 text-right font-semibold">Debit ₹</th>
              <th className="px-4 py-2 text-right font-semibold">Credit ₹</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <m.tr
                key={l.a}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.18 }}
                className="border-t border-line"
              >
                <td className="px-4 py-2.5 text-ink-800">{l.a}</td>
                <td className="tabular px-4 py-2.5 text-right text-ink-900">{l.dr}</td>
                <td className="tabular px-4 py-2.5 text-right text-ink-900">{l.cr}</td>
              </m.tr>
            ))}
            <tr className="border-t-2 border-ink-900/80 bg-surface font-semibold">
              <td className="px-4 py-2.5">Total</td>
              <td className="tabular px-4 py-2.5 text-right">1,65,200.00</td>
              <td className="tabular px-4 py-2.5 text-right">1,65,200.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <m.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700"
      >
        <Check className="size-4" aria-hidden /> Debit = Credit
      </m.p>
    </div>
  );
}

function TrialBalance() {
  const rows = [
    { a: "Sundry Debtors · Mehta Agro Foods", v: "₹9,35,000.00 Dr", d: "+₹1,65,200" },
    { a: "Sales A/c", v: "₹3,40,90,000.00 Cr", d: "+₹1,40,000" },
    { a: "Output CGST", v: "₹15,82,400.00 Cr", d: "+₹12,600" },
    { a: "Output SGST", v: "₹15,82,400.00 Cr", d: "+₹12,600" },
  ];
  return (
    <div>
      <p className="text-sm font-semibold text-ink-900">Trial Balance · as on today</p>
      <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
        {rows.map((r, i) => (
          <m.li
            key={r.a}
            initial={{ backgroundColor: "rgba(212,242,241,0)" }}
            animate={{ backgroundColor: ["rgba(212,242,241,0)", "rgba(212,242,241,1)", "rgba(212,242,241,0)"] }}
            transition={{ delay: 0.2 + i * 0.25, duration: 1.2 }}
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
          >
            <span className="text-ink-800">{r.a}</span>
            <span className="flex items-center gap-2">
              <span className="tabular font-medium text-ink-900">{r.v}</span>
              <DeltaChip value={r.d} />
            </span>
          </m.li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-500">Every figure links back to the vouchers behind it.</p>
    </div>
  );
}

function Reports() {
  const cards = [
    { t: "Profit & loss", v: "Sales ₹3,40,90,000", d: "+₹1,40,000" },
    { t: "Balance sheet", v: "Receivables ₹51,36,500", d: "+₹1,65,200" },
    { t: "GSTR-1", v: "B2B invoices: 1 added", d: "+₹25,200 tax" },
    { t: "Receivables ageing", v: "Mehta Agro Foods · 0–30 days", d: "+₹1,65,200" },
  ];
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((c, i) => (
          <m.div
            key={c.t}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.12 }}
            className="rounded-2xl border border-line border-l-4 border-l-brand-500 p-4"
          >
            <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">{c.t}</p>
            <p className="tabular mt-1 text-sm font-semibold text-ink-900">{c.v}</p>
            <DeltaChip value={c.d} className="mt-2" />
          </m.div>
        ))}
      </div>
      <m.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-night-900 px-4 py-2 text-sm font-semibold text-sun-300"
      >
        <Check className="size-4" aria-hidden /> Tallied to the paisa
      </m.p>
    </div>
  );
}
