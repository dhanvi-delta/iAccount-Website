"use client";

import {
  BarChart3,
  Building2,
  CheckCircle2,
  FileText,
  HandCoins,
  Landmark,
  LayoutDashboard,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useDeltaIQ } from "@/components/layout/deltaiq-launcher";
import { Mark } from "@/components/ui/logo";
import { demoCompany, type DemoInvoice } from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr } from "@/lib/format";
import {
  computeFigures,
  invoiceTax,
  invoiceTotal,
  nextInvoiceNo,
  periodLabels,
  type BranchFilter,
  type Period,
  type View,
} from "./model";
import { NewInvoiceDialog } from "./new-invoice";
import { Tour, tourSteps } from "./tour";
import { BankingView, DashboardView, GstView, InvoicesView, PayablesView, ReceivablesView, ReportsView } from "./views";

export const START_TOUR_EVENT = "groniq:start-tour";

const nav: { id: View; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "invoices", label: "Sales invoices", icon: FileText },
  { id: "receivables", label: "Receivables", icon: HandCoins },
  { id: "payables", label: "Payables", icon: Wallet },
  { id: "banking", label: "Cash & bank", icon: Landmark },
  { id: "gst", label: "GST returns", icon: Building2 },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

/**
 * The sample demo: a clickable GroNiq dashboard on dummy data. Everything runs
 * in the browser; nothing is saved or sent.
 */
export function DemoApp() {
  const [view, setView] = useState<View>("dashboard");
  const [period, setPeriod] = useState<Period>("ytd");
  const [branch, setBranch] = useState<BranchFilter>("All");
  const [added, setAdded] = useState<DemoInvoice[]>([]);
  const [dialog, setDialog] = useState(false);
  const [toast, setToast] = useState<DemoInvoice | null>(null);
  const [tour, setTour] = useState<number | null>(null);
  const [tourDone, setTourDone] = useState(false);
  const { open: openIQ } = useDeltaIQ();

  const f = useMemo(() => computeFigures(period, branch, added), [period, branch, added]);

  const goStep = useCallback((n: number) => {
    const v = tourSteps[n].view;
    if (v) setView(v);
    setToast(null);
    setTour(n);
  }, []);

  useEffect(() => {
    const start = () => {
      document.getElementById("sample-demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setView("dashboard");
      setTimeout(() => setTour(0), 450);
    };
    window.addEventListener(START_TOUR_EVENT, start);
    return () => window.removeEventListener(START_TOUR_EVENT, start);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 9000);
    return () => clearTimeout(t);
  }, [toast]);

  const post = (inv: DemoInvoice) => {
    setAdded((a) => [inv, ...a]);
    setDialog(false);
    setToast(inv);
    setView("invoices");
  };

  const reset = () => {
    setAdded([]);
    setPeriod("ytd");
    setBranch("All");
    setView("dashboard");
    setToast(null);
  };

  const common = { f, period, go: setView, ask: () => openIQ(), newInvoice: () => setDialog(true) };

  return (
    <div id="sample-demo" className="scroll-mt-24">
      {/* Demo bar */}
      <div className="mb-3 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
        <span className="font-semibold">Sample demo</span>
        <span className="hidden text-amber-800 sm:inline">
          Dummy data for an invented company · nothing you do here is saved
        </span>
        <span className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => goStep(0)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-ink-900 shadow-sm hover:bg-amber-100"
          >
            <PlayCircle className="size-4" aria-hidden /> Guided tour
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold text-amber-900 hover:bg-amber-100"
          >
            <RotateCcw className="size-4" aria-hidden /> Reset
          </button>
        </span>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_40px_90px_-50px_rgb(4_34_43/0.55)]">
        {/* App top bar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3">
          <span className="flex items-center gap-2">
            <Mark className="h-7 w-auto" sizes="28px" />
            <span className="leading-tight">
              <span className="flex items-center gap-2 text-sm font-bold text-ink-900">
                {demoCompany.name}
                <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                  Demo company
                </span>
              </span>
              <span className="block text-[11px] text-ink-500">
                {demoCompany.fy} · as on {demoCompany.asOn}
              </span>
            </span>
          </span>

          <div
            data-tour="period"
            role="radiogroup"
            aria-label="Period"
            className="order-last flex w-full rounded-full bg-surface p-1 sm:order-none sm:ml-auto sm:w-auto"
          >
            {(Object.keys(periodLabels) as Period[]).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={period === p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "flex-1 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition sm:flex-none",
                  period === p ? "bg-white text-brand-700 shadow-sm" : "text-ink-600 hover:text-ink-900",
                )}
              >
                {periodLabels[p]}
              </button>
            ))}
          </div>

          <label className="ml-auto flex items-center gap-2 text-xs text-ink-600 sm:ml-0">
            Branch
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value as BranchFilter)}
              className="h-8 rounded-full border border-line bg-white px-2 text-xs font-semibold text-ink-900"
            >
              {(["All", ...demoCompany.branches] as BranchFilter[]).map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>

          <button
            type="button"
            data-tour="ask"
            onClick={() => openIQ()}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-3 py-1.5 text-xs font-semibold text-night-950 hover:bg-accent-300"
          >
            <Sparkles className="size-3.5" aria-hidden /> Ask GroNiq AI
          </button>
          <span
            aria-label="Demo user"
            className="hidden size-8 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800 sm:grid"
          >
            DU
          </span>
        </div>

        {/* Mobile nav */}
        <nav
          aria-label="Demo sections"
          className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line bg-white px-3 py-2 lg:hidden"
        >
          {nav.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setView(n.id)}
              aria-current={view === n.id ? "page" : undefined}
              data-tour={n.id === "invoices" ? "nav-invoices" : undefined}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold",
                view === n.id ? "bg-brand-600 text-white" : "text-ink-700 hover:bg-surface",
              )}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex">
          {/* Sidebar */}
          <nav aria-label="Demo sections" className="hidden w-56 shrink-0 border-r border-line bg-white p-3 lg:block">
            <ul className="space-y-1">
              {nav.map((n) => {
                const Icon = n.icon;
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => setView(n.id)}
                      aria-current={view === n.id ? "page" : undefined}
                      data-tour={n.id === "invoices" ? "nav-invoices" : undefined}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                        view === n.id ? "bg-brand-50 text-brand-800" : "text-ink-700 hover:bg-surface",
                      )}
                    >
                      <Icon className={cn("size-4", view === n.id ? "text-brand-600" : "text-ink-500")} />
                      {n.label}
                      {n.id === "invoices" && added.length > 0 && (
                        <span className="ml-auto rounded-full bg-accent-700 px-1.5 text-[10px] font-bold text-white">
                          +{added.length}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 rounded-2xl bg-night-900 p-4 text-white">
              <Sparkles className="size-5 text-sun-400" aria-hidden />
              <p className="mt-2 text-sm font-semibold">GroNiq AI</p>
              <p className="mt-1 text-xs text-brand-100/80">Ask about dues, sales, GST or cash in plain words.</p>
              <button
                type="button"
                onClick={() => openIQ()}
                className="mt-3 rounded-full bg-sun-400 px-3 py-1.5 text-xs font-semibold text-night-950"
              >
                Ask now · Alt+K
              </button>
            </div>
          </nav>

          {/* Main */}
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:h-[820px] lg:overflow-y-auto" aria-live="polite">
            {view === "dashboard" && <DashboardView {...common} />}
            {view === "invoices" && <InvoicesView {...common} />}
            {view === "receivables" && <ReceivablesView {...common} />}
            {view === "payables" && <PayablesView {...common} />}
            {view === "banking" && <BankingView {...common} />}
            {view === "gst" && <GstView {...common} />}
            {view === "reports" && <ReportsView {...common} />}
          </main>
        </div>
      </div>

      {/* Overlays render on <body>: the page section uses content-visibility, which would trap fixed elements. */}
      {dialog &&
        createPortal(
          <NewInvoiceDialog invoiceNo={nextInvoiceNo(added)} onClose={() => setDialog(false)} onPost={post} />,
          document.body,
        )}

      {toast &&
        createPortal(
          <div
            role="status"
            className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg rounded-2xl bg-night-900 p-4 text-white shadow-2xl sm:bottom-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sun-400" aria-hidden />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold">
                  {toast.no} posted to {toast.customer}
                </p>
                <p className="tabular mt-1 text-brand-100/85">
                  Dr {toast.customer} {inr(invoiceTotal(toast), { paise: false })} · Cr Sales{" "}
                  {inr(toast.taxable, { paise: false })} · Cr Output GST {inr(invoiceTax(toast), { paise: false })}
                </p>
                <p className="mt-1 text-brand-100/70">
                  Receivables, sales and GST on every screen are updated. Saved in this demo only.
                </p>
                <button
                  type="button"
                  onClick={() => setView("gst")}
                  className="mt-2 text-xs font-semibold text-sun-300 underline"
                >
                  See it in GST
                </button>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss"
                className="grid size-7 place-items-center rounded-full hover:bg-white/10"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          </div>,
          document.body,
        )}

      {tour !== null &&
        createPortal(
          <Tour
            step={tour}
            onStep={goStep}
            onClose={() => setTour(null)}
            onFinish={() => {
              setTour(null);
              setTourDone(true);
            }}
          />,
          document.body,
        )}

      {tourDone && createPortal(<TourEnd onClose={() => setTourDone(false)} />, document.body)}
    </div>
  );
}

/** Shown after the last tour step: three ways forward. */
function TourEnd({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const next = [
    {
      href: "/demo",
      t: "Book a live demo",
      d: "See GroNiq on a business like yours, in English, Hindi or Gujarati.",
      primary: true,
    },
    { href: "/pricing", t: "See pricing", d: "Pay for the users, companies and modules you need." },
    { href: "/ai", t: "Meet GroNiq AI", d: "How the AI reads your books, and why it never changes them." },
  ];
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-night-950/55 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tour complete"
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-accent-700 uppercase">Tour complete</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-ink-900">That&apos;s the basics. What next?</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-full hover:bg-surface"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {next.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className={cn(
                  "fold flex h-full flex-col rounded-2xl border p-4 transition hover:-translate-y-0.5",
                  n.primary
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-line bg-white hover:border-brand-300",
                )}
              >
                <span className="font-semibold">{n.t}</span>
                <span className={cn("mt-1 text-sm", n.primary ? "text-brand-50" : "text-ink-600")}>{n.d}</span>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onClose} className="mt-5 text-sm font-semibold text-brand-700 hover:underline">
          Keep exploring the demo
        </button>
      </div>
    </div>
  );
}

/** Button outside the demo frame that starts the guided tour. */
export function StartTourButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(START_TOUR_EVENT))} className={className}>
      {children}
    </button>
  );
}
