"use client";

import { m, AnimatePresence } from "motion/react";
import { Keyboard } from "lucide-react";
import { useState } from "react";
import { SampleBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

type Voucher = {
  key: string;
  match: string[];
  label: string;
  no: string;
  party: { label: string; value: string };
  amount: string;
  narration: string;
  lines: [string, string, string][];
};

const vouchers: Voucher[] = [
  {
    key: "F1",
    match: ["F1"],
    label: "Cash Receipt",
    no: "CR-0418",
    party: { label: "Received from", value: "Nilkanth Electricals" },
    amount: "₹18,500.00",
    narration: "Part payment against INV-1529",
    lines: [
      ["Cash in hand", "18,500.00", ""],
      ["Nilkanth Electricals", "", "18,500.00"],
    ],
  },
  {
    key: "F2",
    match: ["F2"],
    label: "Cash Payment",
    no: "CP-0627",
    party: { label: "Paid to", value: "Site expenses · Surat" },
    amount: "₹6,250.00",
    narration: "Loading and unloading charges",
    lines: [
      ["Site Expenses", "6,250.00", ""],
      ["Cash in hand", "", "6,250.00"],
    ],
  },
  {
    key: "F3",
    match: ["F3"],
    label: "Bank Receipt",
    no: "BR-0233",
    party: { label: "Received from", value: "Aarav Infra Projects" },
    amount: "₹3,00,000.00",
    narration: "NEFT · UTR ending 8812",
    lines: [
      ["ICICI Bank · Current A/c", "3,00,000.00", ""],
      ["Aarav Infra Projects", "", "3,00,000.00"],
    ],
  },
  {
    key: "F10",
    match: ["F10"],
    label: "Bank Payment",
    no: "BP-0176",
    party: { label: "Paid to", value: "Prime Steel Corp" },
    amount: "₹3,20,000.00",
    narration: "After 4-level approval · PQ-0112",
    lines: [
      ["Prime Steel Corp", "3,20,000.00", ""],
      ["ICICI Bank · Current A/c", "", "3,20,000.00"],
    ],
  },
  {
    key: "F6",
    match: ["F6"],
    label: "Contra",
    no: "CT-0051",
    party: { label: "Transfer", value: "Cash deposited in bank" },
    amount: "₹75,000.00",
    narration: "Cash deposit, Ahmedabad branch",
    lines: [
      ["ICICI Bank · Current A/c", "75,000.00", ""],
      ["Cash in hand", "", "75,000.00"],
    ],
  },
  {
    key: "JV",
    match: ["j", "J"],
    label: "Journal Voucher",
    no: "JV-0098",
    party: { label: "Adjustment", value: "Depreciation for November" },
    amount: "₹71,400.00",
    narration: "Plant & machinery, monthly",
    lines: [
      ["Depreciation A/c", "71,400.00", ""],
      ["Plant & Machinery", "", "71,400.00"],
    ],
  },
];

export function KeyboardPlayground() {
  const [active, setActive] = useState(vouchers[0]);
  const [pressed, setPressed] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const press = (v: Voucher) => {
    setActive(v);
    setPressed(v.key);
    setTimeout(() => setPressed(null), 160);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const v = vouchers.find((x) => x.match.includes(e.key));
    if (v) {
      e.preventDefault();
      press(v);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="group"
      aria-label="Keyboard shortcut demo. Focus here and press F1, F2, F3, F10, F6 or J."
      className="group grid grid-cols-1 gap-8 rounded-[2rem] border border-line bg-white p-5 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] outline-none focus-visible:ring-4 focus-visible:ring-brand-200 sm:p-8 lg:grid-cols-[1fr_1.1fr]"
    >
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          <Keyboard className="size-3.5" aria-hidden />
          <span className="hidden lg:inline">Click here, then press F1, F2, F3, F10, F6 or J</span>
          <span className="lg:hidden">Tap a key</span>
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {vouchers.map((v) => {
            const on = active.key === v.key;
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => press(v)}
                aria-pressed={on}
                className={cn(
                  "flex flex-col items-start rounded-2xl border border-b-[5px] px-3 py-3 text-left transition-all sm:px-4",
                  pressed === v.key && "translate-y-1 border-b-2",
                  on
                    ? "border-brand-600 border-b-brand-800 bg-brand-600 text-white"
                    : "border-line border-b-ink-400/50 bg-surface text-ink-900 hover:bg-white",
                )}
              >
                <span className="font-mono text-lg font-semibold sm:text-xl">{v.key}</span>
                <span className={cn("mt-1 text-[11px] leading-tight sm:text-xs", on ? "text-white" : "text-ink-600")}>
                  {v.label}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-ink-600">
          Every screen also has a two-letter code, like{" "}
          <code className="rounded bg-surface px-1.5 font-mono text-xs">BS</code> for Balance Sheet and{" "}
          <code className="rounded bg-surface px-1.5 font-mono text-xs">GW</code> for GSTR-2B. Press{" "}
          <code className="rounded bg-surface px-1.5 font-mono text-xs">F</code> to find anything.
        </p>
      </div>

      <div className="relative min-h-[19rem] overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-1.5 border-b border-line bg-white px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-rose-300" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-leaf-300" />
          <span className="ml-3 text-xs text-ink-500">iAccount · Accounting Vouchers</span>
          <SampleBadge className="ml-auto" />
        </div>
        <AnimatePresence mode="popLayout">
          <m.div
            key={active.key}
            initial={reduce ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? undefined : { x: -40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-semibold text-ink-900">{active.label}</p>
                <p className="font-mono text-xs text-ink-500">{active.no} · Today</p>
              </div>
              <span className="rounded-md bg-white px-2 py-1 font-mono text-xs font-semibold text-brand-700 shadow-sm">
                {active.key}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white p-3">
                <dt className="text-[11px] text-ink-500">{active.party.label}</dt>
                <dd className="mt-0.5 font-medium text-ink-900">{active.party.value}</dd>
              </div>
              <div className="rounded-xl bg-white p-3">
                <dt className="text-[11px] text-ink-500">Amount</dt>
                <dd className="tabular mt-0.5 font-semibold text-ink-900">{active.amount}</dd>
              </div>
              <div className="col-span-2 rounded-xl bg-white p-3">
                <dt className="text-[11px] text-ink-500">Narration</dt>
                <dd className="mt-0.5 text-ink-800">{active.narration}</dd>
              </div>
            </dl>
            <table className="mt-3 w-full text-xs">
              <thead className="text-ink-500">
                <tr>
                  <th className="py-1 text-left font-medium">Ledger</th>
                  <th className="py-1 text-right font-medium">Dr</th>
                  <th className="py-1 text-right font-medium">Cr</th>
                </tr>
              </thead>
              <tbody>
                {active.lines.map((l) => (
                  <tr key={l[0]} className="border-t border-line">
                    <td className="py-1.5 text-ink-800">{l[0]}</td>
                    <td className="tabular py-1.5 text-right">{l[1]}</td>
                    <td className="tabular py-1.5 text-right">{l[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
