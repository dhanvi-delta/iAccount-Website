"use client";

import { X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { View } from "./model";

export type TourStep = { target: string; title: string; text: string; view?: View };

export const tourSteps: TourStep[] = [
  {
    target: "kpis",
    view: "dashboard",
    title: "Your numbers at a glance",
    text: "Sales, profit, cash, receivables, payables and GST. Click any card to open the detail behind it.",
  },
  {
    target: "period",
    view: "dashboard",
    title: "Pick a period",
    text: "Switch between this month, this quarter and year to date. Every figure recalculates.",
  },
  {
    target: "chart",
    view: "dashboard",
    title: "See the trend",
    text: "Hover a month to compare sales and expenses. The months in your period are highlighted.",
  },
  {
    target: "insight",
    view: "dashboard",
    title: "GroNiq AI points things out",
    text: "Insights come from the same books. Click to ask GroNiq AI your own question.",
  },
  {
    target: "nav-invoices",
    title: "Raise a GST invoice",
    text: "Open Sales invoices and press New invoice. It posts to receivables and GST instantly.",
  },
  {
    target: "ask",
    title: "Ask in plain words",
    text: "Press Alt+K or click here to ask GroNiq AI about sales, dues, GST or cash.",
  },
];

type Rect = { top: number; left: number; width: number; height: number };

export function Tour({
  step,
  onStep,
  onClose,
  onFinish,
}: {
  step: number;
  onStep: (n: number) => void;
  onClose: () => void;
  onFinish: () => void;
}) {
  const s = tourSteps[step];
  const [rect, setRect] = useState<Rect | null>(null);
  const card = useRef<HTMLDivElement>(null);

  // Find the target (it may be inside a scrolling panel) and follow it.
  useLayoutEffect(() => {
    let raf = 0;
    // Several elements can share a target (phone and desktop menus): use the visible one.
    const el = () =>
      Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${s.target}"]`)).find(
        (e) => e.offsetParent !== null,
      ) ?? null;
    const first = el();
    first?.scrollIntoView({ block: "center", behavior: "smooth" });
    const measure = () => {
      const t = el();
      if (t && t.offsetParent !== null) {
        const r = t.getBoundingClientRect();
        setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
      } else {
        setRect(null);
      }
      raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [s.target]);

  useEffect(() => {
    card.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && step < tourSteps.length - 1) onStep(step + 1);
      if (e.key === "ArrowLeft" && step > 0) onStep(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, onStep, onClose]);

  const pad = 8;
  const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const cardW = Math.min(340, vw - 24);
  let top = vh / 2 - 90;
  let left = vw / 2 - cardW / 2;
  if (rect) {
    const below = rect.top + rect.height + pad + 12;
    top = below + 190 < vh ? below : Math.max(12, rect.top - pad - 190);
    left = Math.min(Math.max(12, rect.left), vw - cardW - 12);
  }

  return (
    <div className="fixed inset-0 z-[55]" aria-live="polite">
      <div className="absolute inset-0" onClick={onClose} aria-hidden />
      {rect ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-2xl ring-2 ring-sun-400 after:absolute after:-inset-1 after:animate-pulse after:rounded-[1.1rem] after:ring-4 after:ring-sun-400/40"
          style={{
            top: rect.top - pad,
            left: rect.left - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: "0 0 0 9999px rgb(4 34 43 / 0.55)",
          }}
        />
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-night-950/55" />
      )}
      <div
        ref={card}
        tabIndex={-1}
        role="dialog"
        aria-label={`Guided tour, step ${step + 1} of ${tourSteps.length}: ${s.title}`}
        className="absolute rounded-2xl bg-white p-5 shadow-2xl outline-none transition-[top,left] duration-200"
        style={{ top, left, width: cardW }}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-brand-700 uppercase">
            Step {step + 1} of {tourSteps.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tour"
            className="-mt-1 -mr-1 grid size-7 place-items-center rounded-full hover:bg-surface"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <p className="mt-1 text-lg font-bold text-ink-900">{s.title}</p>
        <p className="mt-1 text-sm text-ink-600">{s.text}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-1" aria-hidden>
            {tourSteps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === step ? "w-5 bg-brand-600" : "w-1.5 bg-line"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => onStep(step - 1)}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-ink-700 hover:bg-surface"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => (step < tourSteps.length - 1 ? onStep(step + 1) : onFinish())}
              className="rounded-full bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {step < tourSteps.length - 1 ? "Next" : "Finish"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
