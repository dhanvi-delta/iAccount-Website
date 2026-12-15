"use client";

import { m, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Mark } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

const modules = [
  {
    name: "Inventory",
    text: "Stock from requisition to receipt with live valuation. GRNs flow into purchase entries.",
  },
  {
    name: "Vendor Portal",
    text: "Suppliers register, get scored out of 100 at every approval level, then see their own orders, bills and payments.",
  },
  {
    name: "Gate",
    text: "Material in and out by vehicle. No goods receipt without a gate entry, so bills match what arrived.",
  },
  { name: "PPC", text: "Production planning and control on the same items and parties as your books." },
  { name: "CRM", text: "Leads, inquiries and quotations. Customers share one party master with your ledgers." },
  { name: "Proniq", text: "Tenders, projects, WBS, daily progress and billing for project businesses." },
  { name: "MyTime", text: "HR and payroll: attendance to salary in one portal, next to your accounts." },
  {
    name: "TrackoniQ",
    text: "Field attendance and sales tracking with selfie and location, visits, dealers and outstanding.",
  },
  { name: "Reports", text: "Every report in one place, plus your own. Share, mail, schedule, export to Excel or PDF." },
];

const partners = [
  { name: "ClearTax", text: "GST and e-invoice filing partner." },
  { name: "Tally", text: "Sync with Tally where you still need it." },
  { name: "Zoho", text: "Delta is a Zoho implementation partner." },
  { name: "WhatsApp", text: "Via DoubleTick, Delta's WhatsApp partner." },
];

const CENTER = 50;

function pos(i: number, n: number, r: number, offset = -90) {
  const a = ((offset + (360 / n) * i) * Math.PI) / 180;
  return { x: CENTER + r * Math.cos(a), y: CENTER + r * Math.sin(a) };
}

export function EcosystemOrbit() {
  const [active, setActive] = useState<{ name: string; text: string }>({
    name: "iAccount",
    text: "Your books at the centre. Every Delta module shares the same items, parties and ledgers, so data is entered once and lands in the accounts.",
  });
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
      {/* Orbit (md and up) */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[38rem] md:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r="31" fill="none" stroke="#a9e4e3" strokeWidth="0.25" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#e5e7eb" strokeWidth="0.25" strokeDasharray="1 1.5" />
          {modules.map((m, i) => {
            const p = pos(i, modules.length, 31);
            return (
              <line
                key={m.name}
                x1={p.x}
                y1={p.y}
                x2="50"
                y2="50"
                stroke="#1aabab"
                strokeWidth="0.35"
                strokeDasharray="1.2 2.8"
                className={reduce ? undefined : "animate-flow"}
                style={{ strokeDashoffset: 0, animationDuration: `${1.4 + (i % 3) * 0.4}s` }}
              />
            );
          })}
        </svg>

        <button
          type="button"
          onClick={() =>
            setActive({
              name: "iAccount",
              text: "Your books at the centre. Every Delta module shares the same items, parties and ledgers, so data is entered once and lands in the accounts.",
            })
          }
          className="absolute top-1/2 left-1/2 z-10 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_10px_rgb(212_242_241/0.6),0_20px_50px_-20px_rgb(14_127_126/0.6)]"
        >
          <span className="flex flex-col items-center">
            <Mark className="h-14 w-auto" sizes="56px" />
            <span className="mt-1 text-lg font-bold text-ink-900">
              <span className="text-brand-600">i</span>Account
            </span>
          </span>
        </button>

        {modules.map((m, i) => {
          const p = pos(i, modules.length, 31);
          return (
            <Node
              key={m.name}
              x={p.x}
              y={p.y}
              label={m.name}
              on={active.name === m.name}
              onSelect={() => setActive(m)}
            />
          );
        })}
        {partners.map((m, i) => {
          const p = pos(i, partners.length, 46, -45);
          return (
            <Node
              key={m.name}
              x={p.x}
              y={p.y}
              label={m.name}
              partner
              on={active.name === m.name}
              onSelect={() => setActive(m)}
            />
          );
        })}
      </div>

      {/* List (mobile) */}
      <ul className="grid grid-cols-2 gap-2 md:hidden">
        {[...modules, ...partners].map((m) => (
          <li key={m.name}>
            <button
              type="button"
              onClick={() => setActive(m)}
              className={cn(
                "w-full rounded-xl border px-3 py-2.5 text-left text-sm font-semibold",
                active.name === m.name
                  ? "border-brand-400 bg-brand-50 text-brand-800"
                  : "border-line bg-white text-ink-800",
              )}
            >
              {m.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="fold rounded-3xl border border-line bg-white p-6 shadow-sm" aria-live="polite">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-ink-500 uppercase">
          {partners.some((p) => p.name === active.name)
            ? "Partner"
            : active.name === "iAccount"
              ? "The centre"
              : "Delta module"}
        </p>
        <AnimatePresence mode="wait">
          <m.div
            key={active.name}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
          >
            <p className="mt-2 text-2xl font-bold text-ink-900">{active.name}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{active.text}</p>
          </m.div>
        </AnimatePresence>
        <p className="mt-5 border-t border-line pt-4 text-xs text-ink-500">
          Every Delta product works on its own or as part of Delta iERP. Pick a circle to see how it connects.
        </p>
      </div>
    </div>
  );
}

function Node({
  x,
  y,
  label,
  on,
  partner,
  onSelect,
}: {
  x: number;
  y: number;
  label: string;
  on: boolean;
  partner?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={on}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={cn(
        "absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border font-semibold whitespace-nowrap shadow-sm transition-all",
        partner ? "px-3 py-1.5 text-xs" : "animate-float px-4 py-2 text-sm",
        on
          ? "scale-105 border-brand-600 bg-brand-600 text-white"
          : partner
            ? "border-line bg-surface text-ink-600 hover:border-brand-300"
            : "border-brand-200 bg-white text-ink-900 hover:border-brand-400",
      )}
    >
      {label}
    </button>
  );
}

/** From the iERP sign-in screen: purchase and sales both flow into accounts. */
export function FlowIntoBooks() {
  const col = (title: string, items: { t: string; s?: string }[]) => (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-brand-200/80 uppercase">{title}</p>
      <ol className="mt-3 space-y-3 border-l border-white/20 pl-5">
        {items.map((it) => (
          <li key={it.t} className="relative">
            <span className="absolute top-1.5 -left-[1.53rem] size-2.5 rounded-full bg-white" />
            <span className="text-sm font-medium text-white">{it.t}</span>
            {it.s && <span className="block text-xs text-brand-100/60">{it.s}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {col("Purchase", [
          { t: "Indent" },
          { t: "Purchase Order" },
          { t: "Goods Receipt (GRN)", s: "↓ stock in" },
          { t: "Purchase Invoice" },
        ])}
        {col("Sales", [{ t: "Sales Order" }, { t: "Dispatch Slip", s: "↑ stock out" }, { t: "Sales Invoice" }])}
      </div>
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mint-400/15 px-4 py-3">
        <span className="size-3 rounded-full bg-mint-400 shadow-[0_0_0_5px_rgb(143_203_110/0.25)]" />
        <span>
          <span className="block text-sm font-semibold text-white">Accounts</span>
          <span className="block text-xs text-brand-100/70">Ledgers, registers and financial reports</span>
        </span>
      </div>
      <p className="mt-5 text-sm text-brand-100/80">
        Orders, receipts and invoices share the same items, parties and ledgers, so the bill matches what the store
        received.
      </p>
    </div>
  );
}
