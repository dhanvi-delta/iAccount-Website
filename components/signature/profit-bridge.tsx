"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Bar = { label: string; value: number; kind: "total" | "minus" };

// ₹ lakh, sample company. Sales − costs = gross; gross − expenses = net.
const data: Bar[] = [
  { label: "Sales", value: 284.6, kind: "total" },
  { label: "Materials", value: -152.3, kind: "minus" },
  { label: "Direct labour", value: -35.9, kind: "minus" },
  { label: "Gross profit", value: 96.4, kind: "total" },
  { label: "Salaries", value: -14.8, kind: "minus" },
  { label: "Rent & power", value: -6.25, kind: "minus" },
  { label: "Freight", value: -4.9, kind: "minus" },
  { label: "Other", value: -7.2, kind: "minus" },
  { label: "Net profit", value: 63.25, kind: "total" },
];

const W = 900;
const H = 360;
const PAD = { t: 30, b: 56, l: 10, r: 10 };
const MAX = 300;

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
    <figure>
      <div className="no-scrollbar -mx-2 overflow-x-auto px-2">
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[640px]"
          role="img"
          aria-labelledby="pb-title pb-desc"
        >
          <title id="pb-title">Profit Bridge, sample company, year to date</title>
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
            const fill = b.kind === "total" ? (b.label === "Net profit" ? "#059669" : "#177887") : "#f87185";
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
        <span>₹ lakh · sample company · ties to the Profit & Loss to the paisa</span>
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
