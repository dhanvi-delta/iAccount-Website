"use client";

import { m } from "motion/react";
import { Check, Pause, Play } from "lucide-react";
import { SampleBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { useAutoStep } from "@/lib/hooks";

const stations = [
  { role: "Team Leader", short: "TL", check: "Purchase order and goods receipt checked" },
  { role: "Taxation", short: "TX", check: "GST and TDS on the bill checked" },
  { role: "Account HOD", short: "HOD", check: "Ledger, budget and due date checked" },
  { role: "Treasury", short: "TR", check: "Paid from HDFC Bank · Current A/c" },
];

export function ApprovalRelay() {
  // step 0..3 = at station, 4 = paid
  const { ref, step, setStep, paused, setPaused, reduce } = useAutoStep(stations.length + 1, 1700, { loopPause: 3200 });
  const at = reduce ? stations.length : step;

  return (
    <div
      ref={ref}
      className="rounded-[2rem] border border-line bg-white p-5 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <p className="font-mono text-xs text-ink-500">PQ/26-27/0087 · Payment requisition</p>
          <p className="mt-0.5 font-semibold text-ink-900">Shree Steel Traders · ₹2,40,000.00</p>
        </div>
        <SampleBadge />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-surface"
        >
          {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <ol className="relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-3">
        <div aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-1 rounded-full bg-line md:block">
          <m.div
            className="h-full rounded-full bg-linear-to-r from-brand-500 to-emerald-500"
            animate={{ width: `${(Math.min(at, stations.length - 1) / (stations.length - 1)) * 100}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
        {stations.map((s, i) => {
          const approved = at > i;
          const current = at === i;
          return (
            <li key={s.role} className="relative flex items-center gap-4 md:flex-col md:text-center">
              <button
                type="button"
                onClick={() => {
                  setStep(i);
                  setPaused(true);
                }}
                className={cn(
                  "relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border-2 text-sm font-bold transition-colors",
                  approved
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : current
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-line bg-white text-ink-500",
                )}
                aria-label={`${i + 1}. ${s.role}${approved ? ", approved" : current ? ", reviewing" : ""}`}
              >
                {approved ? <Check className="size-6" aria-hidden /> : s.short}
                {current && !reduce && (
                  <span
                    aria-hidden
                    className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-brand-400"
                  />
                )}
              </button>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-500 uppercase">
                  {i + 1}
                  {["st", "nd", "rd", "th"][i]} approval
                </p>
                <p className="font-semibold text-ink-900">{s.role}</p>
                <p className={cn("mt-1 text-xs transition-colors", approved ? "text-emerald-700" : "text-ink-500")}>
                  {approved ? `✓ ${s.check}` : current ? "Reviewing…" : "Waiting"}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <m.div
        animate={{ opacity: 1 }}
        className={cn(
          "mt-8 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm",
          at >= stations.length ? "bg-emerald-50 text-emerald-800" : "bg-surface text-ink-600",
        )}
        aria-live="polite"
      >
        <span className="font-semibold">
          {at >= stations.length
            ? "Approved at all 4 levels. Bank payment posted."
            : "Money leaves only after the 4th approval."}
        </span>
        <span className="hidden font-mono text-xs sm:inline">Audit log: 4 entries</span>
      </m.div>
    </div>
  );
}
