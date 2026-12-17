"use client";

import { m, useInView } from "motion/react";
import { Sparkles } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

const steps = [
  {
    era: "Then",
    title: "The bahi-khata",
    text: "Red cloth-bound ledgers, written by hand. Trusted, but the owner waited for the munim to add it up.",
    art: <BahiArt />,
  },
  {
    era: "Yesterday",
    title: "Desktop software & spreadsheets",
    text: "Faster entries, but data typed twice: once in accounts, again in Excel, and shared on WhatsApp.",
    art: <GridArt />,
  },
  {
    era: "Today",
    title: "GroNiq live ledger",
    text: "Purchase, stock, sales and accounts on the same items, parties and ledgers. Reports are live, not month-end.",
    art: <LiveArt />,
  },
  {
    era: "Now",
    title: "GroNiq: Accounts + AI",
    text: "Ask your books a question in plain words. Get the answer, the chart and the report it came from.",
    art: <AiArt />,
    highlight: true,
  },
];

export function BahiKhataTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute top-[4.25rem] right-[12%] left-[12%] hidden h-0.5 bg-line lg:block">
        <m.div
          className="h-full origin-left bg-linear-to-r from-ledger-red via-brand-500 to-accent-500"
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </div>
      <div aria-hidden className="absolute top-10 bottom-10 left-10 w-0.5 bg-line sm:hidden" />
      <ol className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {steps.map((s, i) => (
          <m.li
            key={s.title}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.25 + i * 0.3, duration: 0.5 }}
            className="relative flex items-start gap-4 text-left sm:flex-col sm:items-center sm:gap-0 sm:text-center"
          >
            <div
              className={cn(
                "relative z-10 grid size-20 shrink-0 place-items-center rounded-2xl border bg-white shadow-sm sm:size-34 sm:rounded-[2rem]",
                s.highlight ? "border-accent-200 shadow-[0_0_0_6px_rgb(248_176_48/0.12)]" : "border-line",
              )}
            >
              {s.art}
            </div>
            <div className="min-w-0 pt-1 sm:pt-0">
              <p
                className={cn(
                  "text-[11px] font-semibold tracking-[0.18em] uppercase sm:mt-5",
                  s.highlight ? "text-accent-700" : "text-ink-500",
                )}
              >
                {s.era}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink-900 sm:mt-1.5">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600 sm:mx-auto sm:mt-2 sm:max-w-xs">{s.text}</p>
            </div>
          </m.li>
        ))}
      </ol>
    </div>
  );
}

function BahiArt() {
  return (
    <svg viewBox="0 0 96 96" className="size-14 sm:size-24" aria-hidden>
      <rect x="18" y="14" width="60" height="70" rx="6" fill="#b4283b" />
      <rect x="22" y="14" width="4" height="70" fill="#8e1d2e" />
      <path d="M48 14v70" stroke="#f3c44f" strokeWidth="3" />
      <path d="M30 32h12M54 32h16M30 40h10M54 40h12" stroke="#f3c44f" strokeWidth="1.6" opacity=".55" />
      <circle cx="48" cy="58" r="7" fill="#f3c44f" />
      <text x="48" y="61.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b4283b">
        ₹
      </text>
    </svg>
  );
}

function GridArt() {
  return (
    <svg viewBox="0 0 96 96" className="size-14 sm:size-24" aria-hidden>
      <rect x="14" y="18" width="68" height="52" rx="6" fill="#fff" stroke="#9ca3af" strokeWidth="2" />
      {[30, 42, 54].map((y) => (
        <path key={y} d={`M14 ${y}h68`} stroke="#e5e7eb" strokeWidth="2" />
      ))}
      {[36, 58].map((x) => (
        <path key={x} d={`M${x} 18v52`} stroke="#e5e7eb" strokeWidth="2" />
      ))}
      <rect x="14" y="18" width="68" height="12" rx="6" fill="#d1fae5" />
      <path d="M40 78h16M48 70v8" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function LiveArt() {
  return (
    <svg viewBox="0 0 96 96" className="size-14 sm:size-24" aria-hidden>
      <rect x="12" y="16" width="72" height="62" rx="8" fill="#eefaf9" stroke="#a7e3e0" strokeWidth="2" />
      <rect x="18" y="22" width="28" height="16" rx="3" fill="#fff" stroke="#18a8a8" strokeWidth="1.5" />
      <rect x="50" y="22" width="28" height="16" rx="3" fill="#fff" stroke="#f8b030" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={20 + i * 10}
          y={70 - [12, 18, 15, 22, 26, 30][i]}
          width="6"
          height={[12, 18, 15, 22, 26, 30][i]}
          rx="1.5"
          fill={i === 5 ? "#f29a12" : "#18a8a8"}
        />
      ))}
    </svg>
  );
}

function AiArt() {
  return (
    <div className="relative grid size-14 place-items-center sm:size-24">
      <span className="absolute inset-3 rounded-full bg-sun-300/40 blur-xl" />
      <span className="relative grid size-11 place-items-center rounded-xl bg-accent-600 text-white shadow-lg sm:size-16 sm:rounded-2xl">
        <Sparkles className="size-5 sm:size-7" aria-hidden />
      </span>
      <span className="absolute -top-1 -right-2 rounded-full bg-white px-1.5 py-0.5 text-[9px] font-semibold text-accent-700 shadow sm:top-2 sm:right-0">
        Ask
      </span>
    </div>
  );
}
