"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/** Grouped bars: sales vs expenses per month (₹ lakh), with hover details. */
export function SalesExpenseChart({
  labels,
  sales,
  expenses,
  highlight,
}: {
  labels: readonly string[];
  sales: number[];
  expenses: number[];
  /** indexes of months inside the selected period */
  highlight: number[];
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.ceil(Math.max(...sales, ...expenses) / 10) * 10;
  const W = 640;
  const H = 240;
  const pad = { l: 40, r: 8, t: 12, b: 4 };
  const slot = (W - pad.l - pad.r) / labels.length;
  const bw = slot * 0.32;
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const ticks = [0, max / 2, max];

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Sales and expenses by month in lakh rupees. ${labels.map((l, i) => `${l}: sales ${sales[i]}, expenses ${expenses[i]}`).join("; ")}`}
        onMouseLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={pad.l}
              x2={W - pad.r}
              y1={y(t)}
              y2={y(t)}
              stroke="#e5e7eb"
              strokeDasharray={t ? "3 4" : undefined}
            />
          </g>
        ))}
        {labels.map((l, i) => {
          const x = pad.l + i * slot + slot / 2;
          const on = highlight.includes(i);
          return (
            <g key={l} onMouseEnter={() => setHover(i)}>
              <rect
                x={pad.l + i * slot}
                y={pad.t}
                width={slot}
                height={H - pad.t - pad.b}
                fill={hover === i ? "#eefaf9" : "transparent"}
              />
              <rect
                x={x - bw - 1}
                y={y(sales[i])}
                width={bw}
                height={y(0) - y(sales[i])}
                rx={3}
                fill={on ? "#0b7d89" : "#a7e3e0"}
              />
              <rect
                x={x + 1}
                y={y(expenses[i])}
                width={bw}
                height={y(0) - y(expenses[i])}
                rx={3}
                fill={on ? "#f8b030" : "#ffdc94"}
              />
            </g>
          );
        })}
      </svg>
      {/* Axis labels in HTML, not SVG, so they stay readable on phones */}
      {ticks.map((t) => (
        <span
          key={t}
          aria-hidden
          className="tabular absolute left-0 -translate-y-1/2 pr-1.5 text-right text-xs text-ink-500"
          style={{ top: `${(y(t) / H) * 100}%`, width: `${(pad.l / W) * 100}%` }}
        >
          {t}
        </span>
      ))}
      <div
        aria-hidden
        className="mt-1 flex text-xs"
        style={{ paddingLeft: `${(pad.l / W) * 100}%`, paddingRight: `${(pad.r / W) * 100}%` }}
      >
        {labels.map((l, i) => (
          <span
            key={l}
            className={cn(
              "flex-1 text-center",
              highlight.includes(i) ? "font-bold text-ink-900" : "font-medium text-ink-500",
            )}
          >
            {l}
          </span>
        ))}
      </div>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 rounded-xl border border-line bg-white px-3 py-2 text-xs shadow-lg"
          style={{ left: `${Math.min(78, Math.max(2, ((pad.l + hover * slot) / W) * 100))}%` }}
        >
          <p className="font-semibold text-ink-900">{labels[hover]} 2026</p>
          <p className="tabular text-brand-700">Sales ₹{sales[hover]} L</p>
          <p className="tabular text-accent-700">Expenses ₹{expenses[hover]} L</p>
          <p className="tabular text-ink-700">Profit ₹{(sales[hover] - expenses[hover]).toFixed(1)} L</p>
        </div>
      )}
    </div>
  );
}

/** Small area line for cash trend. */
export function CashLine({ labels, values }: { labels: readonly string[]; values: number[] }) {
  const W = 520;
  const H = 160;
  const pad = 16;
  const max = Math.max(...values) * 1.1;
  const pts = values.map((v, i) => [
    pad + (i * (W - 2 * pad)) / (values.length - 1),
    H - pad - (v / max) * (H - 2 * pad),
  ]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0]} ${H - pad} L${pts[0][0]} ${H - pad} Z`;
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Cash and bank at month-end, lakh rupees: ${labels.map((l, i) => `${l} ${values[i]}`).join(", ")}`}
      >
        <defs>
          <linearGradient id="cash-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#18a8a8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#18a8a8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#cash-g)" />
        <path d={line} fill="none" stroke="#0b7d89" strokeWidth="2.5" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={labels[i]}>
            <circle cx={p[0]} cy={p[1]} r={3.5} fill="#fff" stroke="#0b7d89" strokeWidth="2" />
          </g>
        ))}
      </svg>
      {/* Month labels in HTML so they stay readable on phones */}
      <div aria-hidden className="relative h-4 text-xs text-ink-500">
        {pts.map((p, i) => (
          <span key={labels[i]} className="absolute -translate-x-1/2" style={{ left: `${(p[0] / W) * 100}%` }}>
            {labels[i]}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Horizontal segmented bar with a legend. */
export function SegmentBar({
  parts,
  className,
}: {
  parts: { label: string; value: number; color: string }[];
  className?: string;
}) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return (
    <div className={className}>
      <div className="flex h-3 overflow-hidden rounded-full bg-surface" aria-hidden>
        {parts.map((p) => (
          <span key={p.label} className={cn("h-full", p.color)} style={{ width: `${(p.value / total) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
