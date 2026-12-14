"use client";

import { m, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { Check, RotateCcw, Scale } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

const issues = [
  {
    id: "bs",
    level: "Critical",
    title: "The Balance Sheet does not tally",
    text: "1 ledger with a balance is not on the sheet: Kaveri Builders (₹4,90,000 Dr) sits in a group not set for this branch. Put it under Sundry Debtors.",
    fix: "Moved to Sundry Debtors",
  },
  {
    id: "receipts",
    level: "Check",
    title: "₹1,25,000 of receipts not applied",
    text: "3 receipts from Patel Agro Industries are not set against any invoice, so ageing shows them as overdue.",
    fix: "Applied to 3 bills",
  },
  {
    id: "eway",
    level: "Check",
    title: "2 invoices need e-way bill details",
    text: "INV/26-27/0412 and 0415 are over the e-way limit and have no e-way details yet.",
    fix: "E-way details added",
  },
  {
    id: "overdue",
    level: "Info",
    title: "₹9,84,200 overdue from 4 customers",
    text: "The oldest is 74 days, from Shakti Infra Projects. Open Ledger Ageing to follow up.",
    fix: "Follow-up list opened",
  },
];

export function SelfCheckingBooks() {
  const [fixed, setFixed] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const open = issues.length - fixed.length;
  const tilt = open * 4;
  const clean = open === 0;

  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      {/* Balance scale */}
      <div className="flex flex-col items-center">
        <div className="relative grid aspect-square w-full max-w-sm place-items-center rounded-[2.5rem] border border-white/10 bg-white/[0.03]">
          <svg
            viewBox="-24 -6 288 196"
            className="w-[85%]"
            role="img"
            aria-label={clean ? "The books balance" : `${open} issues tilt the balance`}
          >
            <path d="M120 40v120M90 170h60" stroke="#a9e4e3" strokeWidth="5" strokeLinecap="round" />
            <circle cx="120" cy="36" r="7" fill="#8fcb6e" />
            <m.g
              style={{ originX: 0.5, originY: 0 }}
              animate={{ rotate: reduce ? 0 : -tilt }}
              transition={{ type: "spring", stiffness: 60, damping: 9 }}
            >
              <path d="M30 40h180" stroke="#a9e4e3" strokeWidth="5" strokeLinecap="round" />
              <path
                d="M30 40 12 92M30 40l18 52M210 40l-18 52M210 40l18 52"
                stroke="#a9e4e3"
                strokeWidth="1.5"
                opacity=".6"
              />
              <path d="M6 92h48a24 12 0 0 1-48 0Z" fill={clean ? "#67ad4c" : "#1aabab"} />
              <path d="M186 92h48a24 12 0 0 1-48 0Z" fill={clean ? "#67ad4c" : "#f87185"} />
              <text x="30" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#d4f2f1">
                Dr
              </text>
              <text x="210" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#d4f2f1">
                Cr
              </text>
            </m.g>
          </svg>
          <AnimatePresence>
            {clean && (
              <m.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-6 inline-flex items-center gap-2 rounded-full bg-mint-400 px-4 py-1.5 text-sm font-semibold text-night-950"
              >
                <Check className="size-4" aria-hidden /> Debit = Credit. Books are clean.
              </m.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-sm text-brand-100/70" aria-live="polite">
          {clean ? "All clear. Tallied to the paisa." : `${open} thing${open > 1 ? "s" : ""} to look at`}
        </p>
      </div>

      {/* Needs attention */}
      <div className="rounded-3xl border border-white/10 bg-night-950/60 p-4 backdrop-blur sm:p-5">
        <div className="flex items-center justify-between px-1 pb-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className={cn("size-2.5 rounded-full", clean ? "bg-mint-400" : "bg-rose-500")} />
            Needs attention
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-brand-100">{open}</span>
          </p>
          <button
            type="button"
            onClick={() => setFixed([])}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-brand-100/80 hover:bg-white/10"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Reset
          </button>
        </div>
        <ul className="space-y-2.5">
          {issues.map((it, i) => {
            const done = fixed.includes(it.id);
            return (
              <m.li
                key={it.id}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: 0.2 + i * 0.15 }}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-3.5 transition-colors",
                  done ? "border-mint-400/30 bg-mint-400/10" : "border-white/10 bg-white/[0.04]",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg",
                    done
                      ? "bg-mint-400 text-night-950"
                      : it.level === "Critical"
                        ? "bg-rose-500/20 text-rose-300"
                        : "bg-brand-500/20 text-brand-200",
                  )}
                >
                  {done ? <Check className="size-4" aria-hidden /> : <Scale className="size-4" aria-hidden />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                    <span className={cn(done && "text-brand-100/60 line-through decoration-mint-400/60")}>
                      {it.title}
                    </span>
                    {!done && (
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                          it.level === "Critical" ? "bg-rose-500/25 text-rose-200" : "bg-white/10 text-brand-100/80",
                        )}
                      >
                        {it.level}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-brand-100/70">{done ? it.fix : it.text}</p>
                </div>
                {!done && (
                  <button
                    type="button"
                    onClick={() => setFixed((f) => [...f, it.id])}
                    className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-mint-400 hover:text-night-950"
                  >
                    Fix
                  </button>
                )}
              </m.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
