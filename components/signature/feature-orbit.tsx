"use client";

import { m, AnimatePresence } from "motion/react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { createElement, useState } from "react";
import { useDeltaIQ } from "@/components/layout/deltaiq-launcher";
import { Mark } from "@/components/ui/logo";
import { featureGroups } from "@/content/features";
import { cn } from "@/lib/cn";
import { icons, type IconName } from "@/lib/icons";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * GroNiq at the centre, its features around it, and what it connects with on
 * the outer ring. Pick any point to see what it does, open it on the Features
 * page or ask GroNiq AI a question about it.
 */

type Item = {
  id: string;
  /** Short label for the orbit pill. */
  label: string;
  title: string;
  kind: "centre" | "feature" | "ai" | "connect";
  icon: IconName;
  summary: string;
  points: string[];
  href?: string;
  ask?: string;
};

const SHORT: Record<string, string> = {
  dashboard: "Dashboard",
  vouchers: "Billing",
  "gst-tds": "GST & TDS",
  reports: "Reports",
  approvals: "Approvals",
  parties: "Ledgers",
  assets: "Fixed Assets",
  multi: "Branches",
};

const ASK: Record<string, string | undefined> = {
  dashboard: "What is our profit so far this year?",
  vouchers: "Show unpaid invoices",
  "gst-tds": "How much GST do we pay this month?",
  reports: "Show me the sales trend since April",
  approvals: "How much do we owe suppliers?",
  parties: "How much does Aarav Infra owe?",
  multi: "Which branch has the most past due?",
};

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];

const features: Item[] = featureGroups.map((f) => ({
  id: f.id,
  label: SHORT[f.id] ?? f.title,
  title: f.title,
  kind: "feature",
  icon: f.icon,
  summary: firstSentence(f.summary),
  points: f.bullets.slice(0, 3),
  href: `/features#${f.id}`,
  ask: ASK[f.id],
}));

const ai: Item = {
  id: "ai",
  label: "GroNiq AI",
  title: "GroNiq AI",
  kind: "ai",
  icon: "Sparkles",
  summary: "Ask your books anything in plain words and get the figure, a chart and the report it came from.",
  points: [
    "Answers in English, Hindi or Gujarati",
    "Reads only, within each person's rights",
    "Every figure links to its source report",
  ],
  href: "/ai",
  ask: "Compare August and September sales",
};

const ring: Item[] = [...features.slice(0, 4), ai, ...features.slice(4)];

const connects: Item[] = [
  {
    id: "cleartax",
    label: "ClearTax",
    title: "ClearTax",
    kind: "connect",
    icon: "Link2",
    summary: "File GST returns and e-invoices through Delta's filing partner.",
    points: [],
    href: "/integrations",
  },
  {
    id: "tally",
    label: "Tally",
    title: "Tally",
    kind: "connect",
    icon: "FileSpreadsheet",
    summary: "Move your masters and opening balances from Tally, and sync where you still need it.",
    points: [],
    href: "/switch-to-groniq",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    title: "WhatsApp",
    kind: "connect",
    icon: "MessageCircle",
    summary: "Send invoices and reminders on WhatsApp, via DoubleTick, Delta's WhatsApp partner.",
    points: [],
    href: "/integrations",
  },
  {
    id: "ierp",
    label: "Delta iERP",
    title: "Delta iERP modules",
    kind: "connect",
    icon: "Boxes",
    summary:
      "Add Inventory, Gate, Vendor Portal, PPC, CRM or HR later, without migrating. Everything lands in the same GroNiq books.",
    points: [],
    href: "/integrations",
  },
];

const centre: Item = {
  id: "groniq",
  label: "GroNiq",
  title: "GroNiq",
  kind: "centre",
  icon: "Sparkles",
  summary:
    "Accounts + AI on one set of books. Every feature shares the same parties, items and ledgers, so you enter a figure once and every report agrees.",
  points: [
    "19 modules, from vouchers to fixed assets",
    "160+ reports, plus your own",
    "GroNiq AI built in, Alt+K on any screen",
  ],
  href: "/features",
};

const C = 50;
function pos(i: number, n: number, r: number, offset = -90) {
  const a = ((offset + (360 / n) * i) * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
}

export function FeatureOrbit() {
  const [active, setActive] = useState<Item>(centre);
  const reduce = useReducedMotion();
  const { open } = useDeltaIQ();

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      {/* Orbit (md and up) */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[38rem] md:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <radialGradient id="fo-core" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#d3f1ef" stopOpacity="0.9" />
              <stop offset="1" stopColor="#d3f1ef" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="24" fill="url(#fo-core)" />
          <circle cx="50" cy="50" r="33" fill="none" stroke="#a7e3e0" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="47" fill="none" stroke="#e5e7eb" strokeWidth="0.25" strokeDasharray="1 1.5" />
          {ring.map((it, i) => {
            const p = pos(i, ring.length, 33);
            const on = active.id === it.id;
            return (
              <line
                key={it.id}
                x1={p.x}
                y1={p.y}
                x2="50"
                y2="50"
                stroke={it.kind === "ai" ? "#f8b030" : "#18a8a8"}
                strokeWidth={on ? 0.6 : 0.35}
                strokeDasharray="1.2 2.8"
                className={reduce ? undefined : "animate-flow"}
                style={{ animationDuration: `${1.4 + (i % 3) * 0.4}s` }}
              />
            );
          })}
        </svg>

        <button
          type="button"
          onClick={() => setActive(centre)}
          onMouseEnter={() => setActive(centre)}
          aria-pressed={active.id === centre.id}
          className={cn(
            "absolute top-1/2 left-1/2 z-10 grid size-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white transition-shadow",
            active.id === centre.id
              ? "shadow-[0_0_0_10px_rgb(211_241_239/0.9),0_0_0_11px_rgb(24_168_168/0.5),0_24px_60px_-20px_rgb(11_125_137/0.7)]"
              : "shadow-[0_0_0_10px_rgb(211_241_239/0.6),0_20px_50px_-20px_rgb(11_125_137/0.6)]",
          )}
        >
          <span className="flex flex-col items-center">
            <Mark className="h-16 w-auto" sizes="72px" />
            <span className="mt-1 text-xl font-bold tracking-tight text-brand-600">GroNiq</span>
            <span className="text-[10px] font-semibold tracking-[0.14em] text-accent-700 uppercase">Accounts + AI</span>
          </span>
        </button>

        {ring.map((it, i) => {
          const p = pos(i, ring.length, 33);
          return <Node key={it.id} item={it} x={p.x} y={p.y} on={active.id === it.id} onSelect={() => setActive(it)} />;
        })}
        {connects.map((it, i) => {
          const p = pos(i, connects.length, 47, -45);
          return (
            <Node key={it.id} item={it} x={p.x} y={p.y} on={active.id === it.id} onSelect={() => setActive(it)} small />
          );
        })}
      </div>

      {/* List (phones) */}
      <ul className="grid grid-cols-2 gap-2 md:hidden">
        {[centre, ...ring, ...connects].map((it) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => setActive(it)}
              aria-pressed={active.id === it.id}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold",
                active.id === it.id
                  ? it.kind === "ai"
                    ? "border-accent-400 bg-accent-50 text-accent-800"
                    : "border-brand-400 bg-brand-50 text-brand-800"
                  : "border-line bg-white text-ink-800",
              )}
            >
              {createElement(icons[it.icon], { className: "size-4 shrink-0", "aria-hidden": true })}
              {it.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Detail */}
      <div className="fold rounded-3xl border border-line bg-white p-6 shadow-sm" aria-live="polite">
        <AnimatePresence mode="wait">
          <m.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-2xl",
                  active.kind === "ai"
                    ? "bg-accent-400 text-night-950"
                    : active.kind === "connect"
                      ? "bg-surface text-ink-700"
                      : "bg-brand-50 text-brand-600",
                )}
              >
                {active.kind === "centre" ? (
                  <Mark className="h-7 w-auto" sizes="32px" />
                ) : (
                  createElement(icons[active.icon], { className: "size-5", "aria-hidden": true })
                )}
              </span>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-ink-500 uppercase">
                  {active.kind === "centre"
                    ? "The centre"
                    : active.kind === "ai"
                      ? "Built in"
                      : active.kind === "connect"
                        ? "Connects with"
                        : "GroNiq feature"}
                </p>
                <p className="text-2xl font-bold tracking-tight text-ink-900">{active.title}</p>
              </div>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{active.summary}</p>
            {active.points.length > 0 && (
              <ul className="mt-4 space-y-2">
                {active.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm text-ink-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-500" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {active.href && (
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  {active.kind === "centre"
                    ? "See all features"
                    : active.kind === "connect"
                      ? "Learn more"
                      : "Open this feature"}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
              {active.ask && (
                <button
                  type="button"
                  onClick={() => open(active.ask)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent-200 bg-accent-50 px-3.5 py-2 text-left text-sm font-medium text-accent-800 hover:border-accent-300"
                >
                  <Sparkles className="size-4 shrink-0 text-accent-600" aria-hidden />
                  Ask: &ldquo;{active.ask}&rdquo;
                </button>
              )}
            </div>
          </m.div>
        </AnimatePresence>
        <p className="mt-5 border-t border-line pt-4 text-xs text-ink-500">
          Pick any point on the circle. GroNiq AI answers come from the demo company&apos;s dummy books.
        </p>
      </div>
    </div>
  );
}

function Node({
  item,
  x,
  y,
  on,
  small,
  onSelect,
}: {
  item: Item;
  x: number;
  y: number;
  on: boolean;
  small?: boolean;
  onSelect: () => void;
}) {
  const ai = item.kind === "ai";
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      aria-pressed={on}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={cn(
        "absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap shadow-sm transition-all",
        small ? "px-3 py-1.5 text-xs" : "animate-float px-3.5 py-2 text-sm",
        on
          ? ai
            ? "scale-105 border-accent-500 bg-accent-400 text-night-950"
            : "scale-105 border-brand-600 bg-brand-600 text-white"
          : ai
            ? "border-accent-300 bg-accent-50 text-accent-800 hover:border-accent-400"
            : small
              ? "border-line bg-surface text-ink-600 hover:border-brand-300"
              : "border-brand-200 bg-white text-ink-900 hover:border-brand-400",
      )}
    >
      {createElement(icons[item.icon], {
        className: cn(small ? "size-3.5" : "size-4", on ? "" : ai ? "text-accent-600" : "text-brand-600"),
        "aria-hidden": true,
      })}
      {item.label}
    </button>
  );
}
