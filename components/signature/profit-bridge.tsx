"use client";

import { m, useInView } from "motion/react";
import { useRef } from "react";
import { profitBridge } from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

type Bar = { label: string; value: number; kind: "total" | "minus" };

// ₹ lakh, dummy company. Sales − costs = gross; gross − expenses = net.
const data: Bar[] = profitBridge;

const W = 900;
const H = 360;
const PAD = { t: 30, b: 56, l: 10, r: 10 };
const MAX = 380;

const slot = (W - PAD.l - PAD.r) / data.length;
const bw = slot * 0.62;
const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b);

const bars = (() => {
  let running = 0;
  return data.map((d, i) => {
    let top: number, bottom: number;
    if (d.kind === "total") {
      running = d.value;
      top = d.value;
      bottom = 0;
    } else {
      top = running;
      bottom = running + d.value;
      running = bottom;
    }
    return { ...d, i, top, bottom, x: PAD.l + i * slot + (slot - bw) / 2 };
  });
})();

export function ProfitBridge() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();

  return (
    <figure className="mx-auto w-full max-w-[1200px]">
      {/* Phones: the same bridge as a simple list, readable without scrolling sideways */}
      <ol className="space-y-3 sm:hidden">
        {data.map((d) => (
          <li key={d.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className={d.kind === "total" ? "font-semibold text-ink-900" : "text-ink-700"}>{d.label}</span>
              <span className={cn("tabular font-semibold", d.kind === "minus" ? "text-rose-600" : "text-ink-900")}>
                {d.kind === "minus" ? "−" : ""}
                {Math.abs(d.value)}
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface" aria-hidden>
              <div
                className={cn(
                  "h-full rounded-full",
                  d.kind === "minus" ? "bg-rose-400" : d.label === "Net profit" ? "bg-accent-500" : "bg-brand-600",
                )}
                style={{ width: `${(Math.abs(d.value) / data[0].value) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
      <div className="no-scrollbar -mx-2 hidden overflow-x-auto px-2 sm:block">
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[640px]"
          role="img"
          aria-labelledby="pb-title pb-desc"
        >
          <title id="pb-title">Profit bridge, dummy company, year to date</title>
          <desc id="pb-desc">
            {data
              .map((d) => `${d.label}: ₹${Math.abs(d.value)} lakh${d.kind === "minus" ? " taken from profit" : ""}`)
              .join("; ")}
          </desc>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke="#e5e7eb" strokeWidth="2" />
          {bars.map((b, idx) => {
            const yTop = y(b.top);
            const yBot = y(b.bottom);
            const h = Math.max(2, yBot - yTop);
            const fill = b.kind === "total" ? (b.label === "Net profit" ? "#f29a12" : "#0b7d89") : "#f87185";
            const next = bars[idx + 1];
            return (
              <g key={b.label}>
                {next && (
                  <m.line
                    x1={b.x + bw}
                    x2={next.x}
                    y1={y(b.kind === "total" ? b.top : b.bottom)}
                    y2={y(b.kind === "total" ? b.top : b.bottom)}
                    stroke="#9ca3af"
                    strokeDasharray="4 4"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={inView ? { opacity: 1 } : undefined}
                    transition={{ delay: 0.25 + idx * 0.18 + 0.3 }}
                  />
                )}
                <m.rect
                  x={b.x}
                  width={bw}
                  rx={6}
                  fill={fill}
                  initial={reduce ? false : { y: b.kind === "minus" ? yTop : yBot, height: 0 }}
                  animate={inView || reduce ? { y: yTop, height: h } : undefined}
                  transition={{ delay: 0.25 + idx * 0.18, duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                />
                <m.text
                  x={b.x + bw / 2}
                  y={yTop - 9}
                  textAnchor="middle"
                  className="tabular"
                  fontSize="15"
                  fontWeight="700"
                  fill={b.kind === "minus" ? "#e11d48" : "#111827"}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={inView ? { opacity: 1 } : undefined}
                  transition={{ delay: 0.45 + idx * 0.18 }}
                >
                  {b.kind === "minus" ? "−" : ""}
                  {Math.abs(b.value)}
                </m.text>
                <text
                  x={b.x + bw / 2}
                  y={H - 30}
                  textAnchor="middle"
                  fontSize="13.5"
                  fill="#4b5563"
                  fontWeight={b.kind === "total" ? 700 : 500}
                >
                  {b.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-500">
        <span>₹ lakh · dummy data · ties to the profit & loss to the paisa</span>
        <span className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-brand-600" /> Totals
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-rose-400" /> Takes from profit
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
