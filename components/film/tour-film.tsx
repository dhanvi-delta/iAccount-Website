"use client";
/* eslint-disable @next/next/no-img-element -- images inside the film stage are scaled with it */

import { Film, type Scene } from "./engine";
import { AppWindow, Cursor, Dots, StepBadge, Toast, easeOut, lerp, pop, rise, rupees, seg, slideX, typed } from "./kit";
import {
  computeFigures,
  nextInvoiceNo,
  periodLabels,
  type BranchFilter,
  type Period,
} from "@/components/free-demo/model";
import { demoCompany, gstNov, months, monthlySales, type DemoInvoice } from "@/content/demo-data";
import { answerQuestion } from "@/lib/deltaiq/answer";
import { cn } from "@/lib/cn";

/* The tour films a copy of the sample demo, using the sample demo's own figures. */

const WX = 60; // window content origin on the stage
const WY = 104;
const at = (x: number, y: number) => ({ x: WX + x, y: WY + y });

const NEW_INVOICE: DemoInvoice = {
  no: nextInvoiceNo([]),
  date: "30 Nov",
  customer: "Patel Seeds & Co.",
  branch: "Surat",
  taxable: 50000,
  gstRate: 18,
  status: "Unpaid",
  eway: "Added",
};
const NEW_TAX = Math.round(NEW_INVOICE.taxable * 0.18);

const F = {
  ytdAll: computeFigures("ytd", "All", []),
  qAll: computeFigures("quarter", "All", []),
  qSurat: computeFigures("quarter", "Surat", []),
  qSuratNew: computeFigures("quarter", "Surat", [NEW_INVOICE]),
};
type Figs = typeof F.ytdAll;
type Vals = { sales: number; net: number; receivable: number; overdue: number; gst: number };
const vals = (f: Figs): Vals => ({
  sales: f.sales,
  net: f.net,
  receivable: f.receivable,
  overdue: f.overdue,
  gst: f.gstNet,
});
const mix = (a: Figs, b: Figs, x: number): Vals => {
  const e = easeOut(x);
  const va = vals(a);
  const vb = vals(b);
  return {
    sales: lerp(va.sales, vb.sales, e),
    net: lerp(va.net, vb.net, e),
    receivable: lerp(va.receivable, vb.receivable, e),
    overdue: lerp(va.overdue, vb.overdue, e),
    gst: lerp(va.gst, vb.gst, e),
  };
};

const ASK = "How much is past due in Surat?";
const askAnswer = answerQuestion(ASK);

type View = "dashboard" | "receivables" | "gst";

function Mock({
  v,
  f,
  period,
  branch,
  view = "dashboard",
  dropdown = 0,
  ring,
  children,
  style,
}: {
  v: Vals;
  f: Figs;
  period: Period;
  branch: BranchFilter;
  view?: View;
  dropdown?: number;
  ring?: "sales" | "receivables" | "gst" | null;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const nav = ["Dashboard", "Sales invoices", "Receivables", "Payables", "Cash & bank", "GST returns", "Reports"];
  const activeNav = view === "dashboard" ? 0 : view === "receivables" ? 2 : 5;
  const kpis = [
    { k: "sales", l: `Sales · ${periodLabels[period].toLowerCase()}`, v: rupees(v.sales), c: "border-l-brand-500" },
    { k: "net", l: "Net profit", v: rupees(v.net), c: "border-l-accent-500" },
    {
      k: "receivables",
      l: "Receivables",
      v: rupees(v.receivable),
      s: `${rupees(v.overdue)} past due`,
      c: "border-l-rose-500",
    },
    { k: "gst", l: "GST to pay (Nov)", v: rupees(v.gst), c: "border-l-amber-500" },
  ];
  const ms = f.highlight.map((i) => months[i]);
  const max = Math.max(...monthlySales);
  return (
    <AppWindow title="GroNiq · Sample demo" style={{ left: WX, top: WY - 40, width: 1160, height: 580, ...style }}>
      <div className="relative h-[540px] bg-surface/60 text-ink-900">
        {/* top bar */}
        <div className="absolute inset-x-0 top-0 h-14 border-b border-line bg-white">
          <div className="absolute top-3 left-5 flex items-center gap-2">
            <img src="/brand/groniq-mark.webp" alt="" width={26} height={26} className="size-[26px] object-contain" />
            <span className="text-[15px] font-semibold">{demoCompany.name}</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
              DEMO COMPANY
            </span>
          </div>
          {(["month", "quarter", "ytd"] as Period[]).map((pp, k) => (
            <span
              key={pp}
              className={cn(
                "absolute top-3 grid h-8 w-[118px] place-items-center rounded-full text-[13px] font-medium",
                pp === period ? "bg-brand-50 text-brand-700 ring-1 ring-brand-200" : "text-ink-600",
              )}
              style={{ left: 520 + k * 122 }}
            >
              {periodLabels[pp]}
            </span>
          ))}
          <span className="absolute top-3 left-[900px] flex h-8 w-[140px] items-center justify-between rounded-lg border border-line bg-white px-3 text-[13px]">
            <span>
              <span className="text-ink-500">Branch </span>
              {branch}
            </span>
            ▾
          </span>
          <span className="absolute top-3 left-[1050px] grid h-8 w-[100px] place-items-center rounded-full bg-accent-400 text-[12.5px] font-semibold text-night-950">
            ✦ Ask AI
          </span>
        </div>
        {dropdown > 0 && (
          <div
            className="absolute top-12 left-[900px] z-30 w-[140px] overflow-hidden rounded-lg border border-line bg-white py-1 text-[13px] shadow-xl"
            style={rise(dropdown, 8)}
          >
            {["All", ...demoCompany.branches].map((b) => (
              <p
                key={b}
                className={cn(
                  "h-[30px] px-3 leading-[30px]",
                  b === branch ? "bg-brand-50 font-semibold text-brand-700" : "",
                )}
              >
                {b}
              </p>
            ))}
          </div>
        )}
        {/* nav */}
        <div className="absolute top-14 bottom-0 left-0 w-[190px] border-r border-line bg-white pt-4">
          {nav.map((n, k) => (
            <p
              key={n}
              className={cn(
                "mx-3 mb-1.5 h-[34px] rounded-lg px-3 text-[14px] leading-[34px]",
                k === activeNav ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-600",
              )}
            >
              {n}
            </p>
          ))}
        </div>
        {/* main */}
        <div className="absolute top-14 right-0 bottom-0 left-[190px] p-5">
          {view === "dashboard" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[20px] font-bold">Good afternoon, Demo user</p>
                  <p className="text-[13px] text-ink-500">
                    {periodLabels[period]} · {branch === "All" ? "all branches" : branch}
                  </p>
                </div>
                <span className="rounded-full bg-brand-600 px-4 py-2 text-[14px] font-semibold text-white">
                  + New invoice
                </span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {kpis.map((k) => (
                  <div
                    key={k.k}
                    className={cn(
                      "rounded-xl border border-l-4 border-line bg-white px-3.5 py-3",
                      k.c,
                      ring === k.k && "ring-4 ring-sun-400/70",
                    )}
                  >
                    <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">{k.l}</p>
                    <p className="tabular mt-1 text-[21px] font-bold">{k.v}</p>
                    <p className="h-4 text-[12px] text-rose-600">{k.s}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-3">
                <div className="rounded-xl border border-line bg-white p-4">
                  <p className="text-[14px] font-semibold">Sales by month, ₹ lakh</p>
                  <div className="mt-3 flex h-[170px] items-end gap-2.5">
                    {monthlySales.map((s, i) => (
                      <div key={months[i]} className="flex h-full flex-1 flex-col items-center justify-end">
                        <div
                          className={cn(
                            "w-full rounded-t-md",
                            ms.includes(months[i]) ? "bg-brand-500" : "bg-brand-100",
                          )}
                          style={{ height: `${(s / max) * 88}%` }}
                        />
                        <span className="mt-1 text-[11px] text-ink-500">{months[i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-line bg-white p-4">
                  <p className="text-[14px] font-semibold">Receivables by age</p>
                  <div className="mt-3 flex h-3 overflow-hidden rounded-full">
                    {f.ageingRows.map((a, i) => (
                      <span
                        key={a.bucket}
                        className={["bg-brand-400", "bg-brand-600", "bg-amber-400", "bg-rose-500"][i]}
                        style={{ flex: a.amount }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 space-y-2 text-[13px]">
                    {f.ageingRows.map((a, i) => (
                      <p key={a.bucket} className="flex justify-between">
                        <span className="flex items-center gap-2 text-ink-600">
                          <span
                            className={cn(
                              "size-2.5 rounded-sm",
                              ["bg-brand-400", "bg-brand-600", "bg-amber-400", "bg-rose-500"][i],
                            )}
                          />
                          {a.bucket}
                        </span>
                        <span className="tabular font-semibold">{rupees(a.amount)}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
          {view === "receivables" && (
            <>
              <p className="text-[20px] font-bold">Receivables · {branch}</p>
              <p className="text-[13px] text-ink-500">
                Opened from the dashboard card. Every number links to the report behind it.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Outstanding", rupees(f.receivable), ""],
                  ["Past due", rupees(f.overdue), "text-rose-600"],
                  ["Customers past 60 days", String(f.lateCount), ""],
                ].map(([l, val, c]) => (
                  <div key={l} className="rounded-xl border border-line bg-white px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">{l}</p>
                    <p className={cn("tabular mt-1 text-[22px] font-bold", c)}>{val}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white text-[14px]">
                <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] bg-surface px-4 py-2 text-[11px] font-semibold tracking-wide text-ink-500 uppercase">
                  <span>Customer</span>
                  <span className="text-right">Outstanding</span>
                  <span className="text-right">Past due</span>
                  <span className="text-right">Oldest bill</span>
                </div>
                {f.customers.map((c) => (
                  <div key={c.name} className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] border-t border-line px-4 py-2.5">
                    <span className="font-medium">{c.name}</span>
                    <span className="tabular text-right">{rupees(c.outstanding)}</span>
                    <span
                      className={cn("tabular text-right", c.overdue ? "font-semibold text-rose-600" : "text-ink-400")}
                    >
                      {c.overdue ? rupees(c.overdue) : "—"}
                    </span>
                    <span className="text-right text-ink-600">{c.oldestDays} days</span>
                  </div>
                ))}
                <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] border-t border-line px-4 py-2.5 text-ink-500">
                  <span>Other customers</span>
                  <span className="tabular text-right">
                    {rupees(f.receivable - f.customers.reduce((s, c) => s + c.outstanding, 0))}
                  </span>
                  <span className="text-right">—</span>
                  <span />
                </div>
              </div>
            </>
          )}
          {view === "gst" && (
            <>
              <p className="text-[20px] font-bold">GST returns · GSTR-3B summary, November</p>
              <p className="text-[13px] text-ink-500">Includes the invoice you just raised ({NEW_INVOICE.no}).</p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Output tax", rupees(f.gstOutput), ""],
                  ["Input credit", rupees(gstNov.credit), "text-brand-700"],
                  ["Net to pay", rupees(f.gstNet), "text-rose-600"],
                ].map(([l, val, c], i) => (
                  <div
                    key={l}
                    className={cn(
                      "rounded-xl border border-line bg-white px-4 py-4",
                      i === 2 && ring === "gst" && "ring-4 ring-sun-400/70",
                    )}
                  >
                    <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">{l}</p>
                    <p className={cn("tabular mt-1 text-[26px] font-bold", c)}>{val}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-line bg-white p-4 text-[14px]">
                <p className="font-semibold">What changed</p>
                <p className="mt-1 text-ink-600">
                  {NEW_INVOICE.no} for {NEW_INVOICE.customer} added {rupees(NEW_TAX)} of output GST (
                  {rupees(NEW_TAX / 2)} CGST + {rupees(NEW_TAX / 2)} SGST). Net GST moved from {rupees(gstNov.net)} to{" "}
                  {rupees(f.gstNet)}.
                </p>
              </div>
            </>
          )}
        </div>
        {children}
      </div>
    </AppWindow>
  );
}

function Intro(p: number) {
  return (
    <>
      <Mock v={vals(F.ytdAll)} f={F.ytdAll} period="ytd" branch="All" style={{ filter: "blur(3px)", opacity: 0.35 }} />
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="rounded-3xl bg-night-950/90 px-12 py-10 text-center text-white shadow-2xl ring-1 ring-white/10"
          style={pop(seg(p, 0, 0.3))}
        >
          <p className="text-[15px] font-semibold tracking-[0.2em] text-sun-300 uppercase">Tour guide</p>
          <p className="mt-3 text-[50px] leading-tight font-bold">The sample demo in 45 seconds</p>
          <p className="mt-3 text-[19px] text-white/70" style={rise(seg(p, 0.35, 0.6))}>
            Six steps · no sign-up · dummy data for an invented company
          </p>
        </div>
      </div>
    </>
  );
}

function Period_(p: number) {
  const after = p > 0.33;
  const v = after ? mix(F.ytdAll, F.qAll, seg(p, 0.34, 0.52)) : vals(F.ytdAll);
  return (
    <>
      <Mock
        v={v}
        f={after ? F.qAll : F.ytdAll}
        period={after ? "quarter" : "ytd"}
        branch="All"
        ring={after && p < 0.85 ? "sales" : null}
      />
      <StepBadge n={1} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(500, 420) },
          { at: 0.3, ...at(701, 28) },
          { at: 0.6, ...at(701, 28) },
          { at: 0.85, ...at(360, 220) },
        ]}
        clicks={[0.32]}
      />
    </>
  );
}

function Branch_(p: number) {
  const surat = p > 0.46;
  const v = surat ? mix(F.qAll, F.qSurat, seg(p, 0.47, 0.62)) : vals(F.qAll);
  const open = p > 0.23 && p < 0.48 ? seg(p, 0.23, 0.28) : 0;
  return (
    <>
      <Mock
        v={v}
        f={surat ? F.qSurat : F.qAll}
        period="quarter"
        branch={surat ? "Surat" : "All"}
        dropdown={open}
        ring={surat && p > 0.6 ? "receivables" : null}
      />
      <StepBadge n={2} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(360, 220) },
          { at: 0.2, ...at(980, 28) },
          { at: 0.3, ...at(980, 28) },
          { at: 0.42, ...at(960, 125) },
          { at: 0.55, ...at(960, 125) },
          { at: 0.8, ...at(780, 175) },
        ]}
        clicks={[0.22, 0.45]}
      />
    </>
  );
}

function Drill(p: number) {
  const open = p > 0.3;
  return (
    <>
      <Mock
        v={vals(F.qSurat)}
        f={F.qSurat}
        period="quarter"
        branch="Surat"
        view={open ? "receivables" : "dashboard"}
        ring={!open ? "receivables" : null}
        style={open ? {} : undefined}
      />
      <StepBadge n={3} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(780, 175) },
          { at: 0.25, ...at(793, 182) },
          { at: 0.5, ...at(793, 182) },
          { at: 0.85, ...at(520, 330) },
        ]}
        clicks={[0.28]}
      />
    </>
  );
}

function Invoice(p: number) {
  const modal = p > 0.15 && p < 0.7;
  const saved = p > 0.68;
  const v = saved ? mix(F.qSurat, F.qSuratNew, seg(p, 0.72, 0.86)) : vals(F.qSurat);
  const mx = seg(p, 0.15, 0.22) - seg(p, 0.66, 0.7);
  return (
    <>
      <Mock
        v={v}
        f={saved ? F.qSuratNew : F.qSurat}
        period="quarter"
        branch="Surat"
        ring={saved && p > 0.74 ? "receivables" : null}
      >
        {modal && (
          <div className="absolute inset-0 z-40 bg-night-950/40" style={{ opacity: mx }}>
            <div
              className="absolute top-[70px] left-[370px] w-[460px] rounded-2xl bg-white p-6 shadow-2xl"
              style={pop(mx)}
            >
              <p className="text-[19px] font-bold">New sales invoice · {NEW_INVOICE.no}</p>
              <p className="mt-4 text-[11px] font-semibold tracking-wide text-ink-500 uppercase">Customer</p>
              <div className="mt-1 h-10 rounded-lg border-2 border-brand-300 px-3 text-[15px] leading-9">
                {typed(NEW_INVOICE.customer, seg(p, 0.24, 0.34))}
              </div>
              <p className="mt-1 h-4 text-[12px] text-brand-700" style={{ opacity: seg(p, 0.34, 0.37) }}>
                Surat · intra-state, so CGST + SGST
              </p>
              <div className="mt-3 grid grid-cols-[1fr_130px] gap-3 text-[14px]">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">Item</p>
                  <div className="mt-1 h-10 rounded-lg border border-line px-3 leading-10">
                    {typed("Seed drums", seg(p, 0.37, 0.42))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">Taxable value</p>
                  <div className="tabular mt-1 h-10 rounded-lg border border-line px-3 text-right leading-10">
                    {typed("50,000", seg(p, 0.42, 0.47))}
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-1 text-[14px]" style={rise(seg(p, 0.48, 0.54))}>
                <p className="flex justify-between text-ink-600">
                  <span>CGST 9%</span>
                  <span className="tabular">{rupees(NEW_TAX / 2)}</span>
                </p>
                <p className="flex justify-between text-ink-600">
                  <span>SGST 9%</span>
                  <span className="tabular">{rupees(NEW_TAX / 2)}</span>
                </p>
                <p className="flex justify-between border-t border-line pt-1.5 text-[17px] font-bold">
                  <span>Total</span>
                  <span className="tabular">{rupees(NEW_INVOICE.taxable + NEW_TAX)}</span>
                </p>
              </div>
              <div className="mt-4 flex justify-end">
                <span
                  className={cn(
                    "rounded-full px-5 py-2 text-[14px] font-semibold text-white",
                    p > 0.65 ? "bg-brand-700" : "bg-brand-600",
                  )}
                >
                  Save invoice
                </span>
              </div>
            </div>
          </div>
        )}
      </Mock>
      <Toast
        x={seg(p, 0.72, 0.78) - seg(p, 0.96, 1)}
        text={`${NEW_INVOICE.no} saved · receivables and GST updated`}
        className="top-[560px] left-[300px]"
      />
      <StepBadge n={4} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(520, 330) },
          { at: 0.12, ...at(1075, 99) },
          { at: 0.2, ...at(1075, 99) },
          { at: 0.3, ...at(600, 180) },
          { at: 0.5, ...at(600, 180) },
          { at: 0.63, ...at(746, 432) },
          { at: 0.72, ...at(746, 432) },
          { at: 0.9, ...at(820, 230) },
        ]}
        clicks={[0.14, 0.65]}
      />
    </>
  );
}

function Gst(p: number) {
  const open = p > 0.3;
  return (
    <>
      <Mock
        v={vals(F.qSuratNew)}
        f={F.qSuratNew}
        period="quarter"
        branch="Surat"
        view={open ? "gst" : "dashboard"}
        ring={open && p > 0.45 ? "gst" : null}
      />
      <StepBadge n={5} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(820, 230) },
          { at: 0.25, ...at(95, 289) },
          { at: 0.5, ...at(95, 289) },
          { at: 0.85, ...at(880, 200) },
        ]}
        clicks={[0.28]}
      />
    </>
  );
}

function Ask(p: number) {
  const panel = seg(p, 0.14, 0.22);
  const asked = p > 0.45;
  return (
    <>
      <Mock v={vals(F.qSuratNew)} f={F.qSuratNew} period="quarter" branch="Surat">
        {p > 0.13 && (
          <div
            className="absolute top-14 right-0 bottom-0 z-40 flex w-[420px] flex-col border-l border-line bg-white shadow-2xl"
            style={slideX(panel, 120)}
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="grid size-7 place-items-center rounded-lg bg-accent-600 text-[13px] text-white">✦</span>
              <span className="text-[14px] font-semibold">GroNiq AI</span>
              <span className="text-[12px] text-ink-500">· reads only</span>
            </div>
            <div className="flex-1 space-y-3 p-4">
              {asked && (
                <div className="flex justify-end" style={rise(seg(p, 0.45, 0.5))}>
                  <span className="rounded-2xl rounded-br-md bg-brand-600 px-3.5 py-2 text-[14px] text-white">
                    {ASK}
                  </span>
                </div>
              )}
              {p > 0.5 && p < 0.58 && (
                <div className="flex items-center gap-2 rounded-2xl bg-surface px-3 py-2.5 text-[13px] text-ink-600">
                  <Dots p={p} /> {askAnswer.reading}…
                </div>
              )}
              {p >= 0.58 && (
                <div className="rounded-2xl border border-line p-3.5" style={rise(seg(p, 0.58, 0.64))}>
                  <p className="text-[14px] leading-relaxed text-ink-800">{askAnswer.summary}</p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {askAnswer.stats.map((s, i) => (
                      <div
                        key={s.label}
                        className="rounded-lg bg-surface px-2 py-1.5"
                        style={pop(seg(p, 0.64 + i * 0.03, 0.7 + i * 0.03))}
                      >
                        <p className="truncate text-[9.5px] font-semibold text-ink-500 uppercase">{s.label}</p>
                        <p className={cn("tabular text-[13px] font-bold", s.tone === "warn" ? "text-rose-600" : "")}>
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[11px] text-ink-500">Figures calculated from the books</p>
                </div>
              )}
            </div>
            <div className="border-t border-line p-3">
              <div className="flex h-10 items-center rounded-xl border-2 border-brand-200 px-3 text-[14px]">
                <span className="flex-1">
                  {asked ? <span className="text-ink-400">Ask anything…</span> : typed(ASK, seg(p, 0.24, 0.42))}
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-accent-600 text-white">↑</span>
              </div>
            </div>
          </div>
        )}
      </Mock>
      <StepBadge n={6} x={seg(p, 0, 0.15)} />
      <Cursor
        p={p}
        keys={[
          { at: 0, ...at(880, 200) },
          { at: 0.1, ...at(1100, 28) },
          { at: 0.2, ...at(1100, 28) },
          { at: 0.42, ...at(1123, 508) },
          { at: 0.9, ...at(1123, 508) },
        ]}
        clicks={[0.12, 0.44]}
      />
    </>
  );
}

function Outro(p: number) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="text-[64px] font-bold tracking-tight text-white" style={pop(seg(p, 0, 0.25))}>
        Your turn.
      </p>
      <p className="mt-3 text-[22px] text-white/75" style={rise(seg(p, 0.2, 0.4))}>
        Every click in this tour works in the sample demo.
      </p>
      <div className="mt-9 flex items-center gap-4" style={rise(seg(p, 0.35, 0.55))}>
        <span className="rounded-full bg-sun-400 px-8 py-4 text-[21px] font-bold text-night-950">
          Try sample demo
        </span>
        <span className="text-[17px] text-white/60">No sign-up · nothing is saved</span>
      </div>
    </div>
  );
}

export const tourScenes: Scene[] = [
  { id: "intro", chapter: "Intro", duration: 3500, render: Intro },
  {
    id: "period",
    chapter: "Pick a period",
    caption: "Switch between this month, this quarter and the year to date.",
    duration: 6500,
    render: Period_,
  },
  {
    id: "branch",
    chapter: "Pick a branch",
    caption: `Filter by branch. Receivables follow: Surat customers owe ${rupees(F.qSurat.receivable)}.`,
    duration: 6500,
    render: Branch_,
  },
  {
    id: "drill",
    chapter: "Click any number",
    caption: "Every card opens the report behind it.",
    duration: 6500,
    render: Drill,
  },
  {
    id: "invoice",
    chapter: "Raise an invoice",
    caption: "GST is worked out for you, and the dashboard updates at once.",
    duration: 8500,
    render: Invoice,
  },
  {
    id: "gst",
    chapter: "Check GST",
    caption: "The GSTR-3B summary already includes the new invoice.",
    duration: 6000,
    render: Gst,
  },
  {
    id: "ask",
    chapter: "Ask GroNiq AI",
    caption: "Ask in plain words. The answer is calculated from the books.",
    duration: 7500,
    render: Ask,
  },
  { id: "outro", chapter: "Your turn", duration: 4200, render: Outro },
];

export function TourFilm({ className, autoPlay }: { className?: string; autoPlay?: boolean }) {
  return (
    <Film
      id="tour"
      title="Tour guide: the sample demo in 45 seconds"
      scenes={tourScenes}
      className={className}
      autoPlay={autoPlay}
    />
  );
}
