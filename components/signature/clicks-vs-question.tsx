"use client";

import { m, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, MousePointerClick, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Keycap } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const steps = [
  "Open Financial Reports",
  "Open receivables ageing",
  "Choose the receivables side",
  "Set the date and branch",
  "Sort by overdue",
  "Export to Excel",
  "Write a summary for the owner",
];

const QUESTION = "Which customers should we follow up for payment?";
const STEP_MS = 420;
const TYPE_MS = 24;

/**
 * "Seven clicks, or one question": the usual way to answer an owner's
 * question, next to asking DeltaIQ.
 */
export function ClicksVsQuestion() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0); // 0..steps.length, then typing
  const [typed, setTyped] = useState(0);
  const [run, setRun] = useState(0);

  const clicks = reduce ? steps.length : Math.min(tick, steps.length);
  const typedCount = reduce ? QUESTION.length : typed;
  const answered = typedCount >= QUESTION.length;

  useEffect(() => {
    if (reduce || !inView) return;
    if (tick < steps.length) {
      const t = setTimeout(() => setTick((n) => n + 1), tick === 0 ? 500 : STEP_MS);
      return () => clearTimeout(t);
    }
    if (typed < QUESTION.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 500 : TYPE_MS);
      return () => clearTimeout(t);
    }
  }, [inView, reduce, tick, typed, run]);

  const replay = () => {
    setTick(0);
    setTyped(0);
    setRun((r) => r + 1);
  };

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* The usual way */}
      <div className="fold rounded-[2rem] border border-line bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold tracking-wide text-ink-500 uppercase">The usual way</p>
          <span className="tabular inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-bold text-ink-900">
            <MousePointerClick className="size-4 text-ink-500" aria-hidden /> {clicks} click{clicks === 1 ? "" : "s"}
          </span>
        </div>
        <ol className="mt-5 space-y-2">
          {steps.map((s, i) => {
            const done = i < clicks;
            return (
              <li
                key={s}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-all duration-300",
                  done ? "border-line bg-surface text-ink-800" : "border-dashed border-line text-ink-500",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors",
                    done ? "bg-ink-700 text-white" : "bg-line text-ink-600",
                  )}
                >
                  {i + 1}
                </span>
                {s}
              </li>
            );
          })}
        </ol>
        <p className="mt-5 text-sm text-ink-600">Seven clicks, a spreadsheet, and the owner is still waiting.</p>
      </div>

      {/* With DeltaIQ */}
      <div className="fold dot-grid relative flex flex-col overflow-hidden rounded-[2rem] bg-night-900 p-6 text-white sm:p-8">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(143_203_110/0.25),transparent)]"
        />
        <div className="relative flex items-center justify-between">
          <p className="text-sm font-semibold tracking-wide text-mint-300 uppercase">With DeltaIQ</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-400 px-3 py-1 text-sm font-bold text-night-950">
            <Sparkles className="size-4" aria-hidden /> 1 question
          </span>
        </div>
        <div className="relative mt-5 flex items-center gap-2 text-sm text-brand-100/80">
          Press{" "}
          <Keycap size="sm" className="border-white/20 border-b-white/30 bg-white/10 text-white">
            Alt+K
          </Keycap>{" "}
          anywhere in iAccount, then ask:
        </div>
        <div className="relative mt-4 min-h-14 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-[15px]">
          {QUESTION.slice(0, typedCount)}
          {!answered && clicks >= steps.length && (
            <span aria-hidden className="ml-0.5 inline-block h-4 w-px animate-blink bg-mint-300 align-middle" />
          )}
        </div>
        <AnimatePresence>
          {answered && (
            <m.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative mt-4 rounded-2xl bg-white p-4 text-ink-900"
            >
              <p className="text-sm leading-relaxed">
                Start with five customers: they owe <strong>₹38.9 lakh</strong> of your ₹51.4 lakh receivables.{" "}
                <strong className="text-rose-600">₹12.49 lakh</strong> is past due.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                <ArrowUpRight className="size-3.5" aria-hidden /> Open receivables ageing
              </span>
            </m.div>
          )}
        </AnimatePresence>
        <div className="relative mt-auto flex items-center justify-between pt-6">
          <p className="text-sm text-brand-100/80">Same figures as the report. Seconds, not minutes.</p>
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Replay
          </button>
        </div>
      </div>
    </div>
  );
}
