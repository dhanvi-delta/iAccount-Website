"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { RotateCcw, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SampleBadge } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Status = "matched" | "differs" | "missingBooks" | "missing2b";

const rows: { portal?: [string, string, string]; books?: [string, string, string]; status: Status; note?: string }[] = [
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

const meta: Record<Status, { label: string; cls: string }> = {
  matched: { label: "Matched", cls: "bg-leaf-50 text-leaf-700 border-leaf-200" },
  differs: { label: "Amount differs", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  missingBooks: { label: "Missing in books", cls: "bg-rose-50 text-rose-700 border-rose-200" },
  missing2b: { label: "Missing in 2B", cls: "bg-violet-50 text-violet-700 border-violet-200" },
};

export function Gstr2bMatch() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [step, setDone] = useState(0);
  // With reduced motion, show every result at once.
  const done = reduce ? rows.length : step;
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce || !inView || done >= rows.length) return;
    const t = setTimeout(() => setDone((d) => d + 1), done === 0 ? 700 : 420);
    return () => clearTimeout(t);
  }, [inView, done, reduce, run]);

  const counts = rows
    .slice(0, done)
    .reduce<Record<Status, number>>((acc, r) => ({ ...acc, [r.status]: acc[r.status] + 1 }), {
      matched: 0,
      differs: 0,
      missingBooks: 0,
      missing2b: 0,
    });

  return (
    <div
      ref={ref}
      className="fold rounded-[2rem] border border-line bg-white p-4 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-line pb-4">
        <div>
          <p className="font-semibold text-ink-900">GSTR-2B Reconciliation</p>
          <p className="text-xs text-ink-500">November 2026 · portal statement vs your purchase bills</p>
        </div>
        <SampleBadge />
        <div className="ml-auto flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
            <Upload className="size-3.5" aria-hidden /> GSTR-2B JSON uploaded
          </span>
          <button
            type="button"
            onClick={() => {
              setDone(0);
              setRun((r) => r + 1);
            }}
            className="grid size-8 place-items-center rounded-full border border-line text-ink-600 hover:bg-surface"
            aria-label="Run the match again"
          >
            <RotateCcw className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" aria-live="polite">
        {(Object.keys(meta) as Status[]).map((k) => (
          <span key={k} className={cn("tabular rounded-full border px-2.5 py-1 text-xs font-semibold", meta[k].cls)}>
            {meta[k].label} · {counts[k]}
          </span>
        ))}
      </div>

      <div className="mt-4 hidden grid-cols-[1fr_9.5rem_1fr] gap-3 px-3 text-[11px] font-semibold tracking-wide text-ink-500 uppercase sm:grid">
        <span>GST portal (GSTR-2B)</span>
        <span className="text-center">Result</span>
        <span>Your purchase bills</span>
      </div>
      <ul className="mt-2 space-y-2">
        {rows.map((r, i) => {
          const shown = i < done;
          const scanning = i === done && inView && !reduce;
          return (
            <li
              key={i}
              className={cn(
                "relative grid grid-cols-1 gap-2 overflow-hidden rounded-xl border p-3 text-sm transition-colors sm:grid-cols-[1fr_9.5rem_1fr] sm:items-center sm:gap-3",
                shown && r.status !== "matched" ? "border-amber-200 bg-amber-50/40" : "border-line",
              )}
            >
              {scanning && (
                <m.span
                  aria-hidden
                  className="absolute inset-y-0 w-24 bg-linear-to-r from-transparent via-brand-200/60 to-transparent"
                  initial={{ left: "-6rem" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 0.6, ease: "linear" }}
                />
              )}
              <Cell data={r.portal} />
              <div className="flex flex-col items-start sm:items-center">
                {shown ? (
                  <m.span
                    initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                      meta[r.status].cls,
                    )}
                  >
                    {meta[r.status].label}
                  </m.span>
                ) : (
                  <span className="h-5 w-24 rounded-full bg-surface" />
                )}
                {shown && r.note && <span className="mt-1 text-[11px] text-ink-500">{r.note}</span>}
              </div>
              <Cell data={r.books} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Cell({ data }: { data?: [string, string, string] }) {
  if (!data) return <span className="text-xs text-ink-500 italic">— not found —</span>;
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="min-w-0">
        <span className="block truncate font-medium text-ink-900">{data[0]}</span>
        <span className="font-mono text-[11px] text-ink-500">{data[1]}</span>
      </span>
      <span className="tabular font-semibold text-ink-900">{data[2]}</span>
    </div>
  );
}
