"use client";
/* eslint-disable @next/next/no-img-element -- images inside the film stage are scaled with it */

import { Film, type Scene } from "./engine";
import { AppWindow, Cursor, Dots, Toast, countRs, pop, rise, rupees, seg, slideX, typed } from "./kit";
import {
  demoVouchers,
  gstNov,
  gstr2bSample,
  monthlySales,
  months,
  profitBridge,
  topCustomers,
  totals,
} from "@/content/demo-data";
import { answerQuestion } from "@/lib/deltaiq/answer";
import { cn } from "@/lib/cn";

const inv = demoVouchers.invoice;
const req = demoVouchers.requisition;
const ASK = "Which customers should we follow up for payment?";
const askAnswer = answerQuestion(ASK);

function Intro(p: number) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <img
        src="/brand/groniq-mark.webp"
        alt=""
        width={132}
        height={132}
        className="size-[132px] object-contain"
        style={pop(seg(p, 0, 0.3))}
      />
      <div className="mt-6 flex items-center gap-3" style={rise(seg(p, 0.2, 0.45))}>
        <span className="text-[68px] font-bold tracking-tight text-white">GroNiq</span>
        <span className="rounded-xl bg-accent-400 px-3 py-1 text-[30px] font-bold text-night-950">+AI</span>
      </div>
      <p className="mt-4 h-10 text-[30px] font-semibold text-sun-300">
        {typed("Accounts kept right. AI that helps you grow.", seg(p, 0.42, 0.86))}
      </p>
      <p className="mt-6 text-[17px] text-white/60" style={rise(seg(p, 0.75, 0.95))}>
        GroNiq · Accounts + AI · the product in 50 seconds
      </p>
    </div>
  );
}

function Record(p: number) {
  const name = typed("Mehta Agro Foods", seg(p, 0.1, 0.2));
  const saved = p > 0.64;
  return (
    <>
      <AppWindow
        title="GroNiq · Sales invoice"
        style={{ left: 70, top: 56, width: 700, height: 570, ...rise(seg(p, 0, 0.08)) }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-[24px] font-bold text-ink-900">Sales invoice</p>
            <span className="rounded-full bg-brand-50 px-3 py-1 font-mono text-[13px] font-semibold text-brand-700">
              {inv.no} · 29 Nov 2026
            </span>
          </div>
          <p className="mt-5 text-[12px] font-semibold tracking-wide text-ink-500 uppercase">Customer</p>
          <div
            className={cn(
              "mt-1.5 flex h-12 items-center rounded-xl border-2 px-4 text-[18px] text-ink-900",
              p > 0.09 && p < 0.22 ? "border-brand-500" : "border-line",
            )}
          >
            {name}
            {p > 0.09 && p < 0.22 && <span className="ml-0.5 h-6 w-0.5 bg-brand-600" />}
          </div>
          <p className="mt-1.5 h-5 text-[13px] text-brand-700" style={{ opacity: seg(p, 0.2, 0.24) }}>
            Surat · Gujarat · intra-state, so CGST + SGST
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-line">
            <div className="grid grid-cols-[1fr_70px_110px_130px] bg-surface px-4 py-2 text-[12px] font-semibold tracking-wide text-ink-500 uppercase">
              <span>Item</span>
              <span className="text-right">Qty</span>
              <span className="text-right">Rate</span>
              <span className="text-right">Amount</span>
            </div>
            <div
              className="grid grid-cols-[1fr_70px_110px_130px] px-4 py-3 text-[17px] text-ink-900"
              style={rise(seg(p, 0.22, 0.28))}
            >
              <span>Pump sets</span>
              <span className="text-right">{typed("5", seg(p, 0.3, 0.33))}</span>
              <span className="text-right">{typed("28,000", seg(p, 0.34, 0.4))}</span>
              <span className="tabular text-right font-semibold">
                {p > 0.4 ? countRs(inv.taxable, seg(p, 0.4, 0.46)) : ""}
              </span>
            </div>
          </div>
          <div className="mt-4 ml-auto w-[330px] space-y-1.5 text-[16px]">
            {[
              ["CGST 9%", inv.cgst],
              ["SGST 9%", inv.sgst],
            ].map(([l, v], i) => (
              <div
                key={l}
                className="flex justify-between text-ink-600"
                style={rise(seg(p, 0.46 + i * 0.03, 0.52 + i * 0.03))}
              >
                <span>{l}</span>
                <span className="tabular">{countRs(v as number, seg(p, 0.47 + i * 0.03, 0.53 + i * 0.03))}</span>
              </div>
            ))}
            <div
              className="flex justify-between border-t border-line pt-2 text-[22px] font-bold text-ink-900"
              style={rise(seg(p, 0.52, 0.56))}
            >
              <span>Total</span>
              <span className="tabular">{countRs(inv.total, seg(p, 0.52, 0.6))}</span>
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <span
              className={cn(
                "rounded-xl px-6 py-3 text-[16px] font-semibold text-white shadow-lg",
                saved ? "bg-brand-700" : "bg-brand-600",
              )}
              style={{ transform: `scale(${p > 0.63 && p < 0.66 ? 0.95 : 1})` }}
            >
              {saved ? "Saved ✓" : "Save · Ctrl+S"}
            </span>
          </div>
        </div>
      </AppWindow>
      <Toast
        x={seg(p, 0.66, 0.72) - seg(p, 0.95, 1)}
        text={`Saved ${inv.no} · posted to the ledger`}
        className="top-[560px] left-[96px]"
      />

      <AppWindow
        title={`Ledger postings · ${inv.no}`}
        style={{ left: 810, top: 120, width: 400, height: 410, ...slideX(seg(p, 0.68, 0.78)) }}
      >
        <div className="space-y-2 p-5">
          {[
            ["Dr", inv.customer, inv.total],
            ["Cr", "Sales", inv.taxable],
            ["Cr", "Output CGST", inv.cgst],
            ["Cr", "Output SGST", inv.sgst],
          ].map(([side, l, v], i) => (
            <div
              key={l as string}
              className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5 text-[15px]"
              style={rise(seg(p, 0.74 + i * 0.03, 0.8 + i * 0.03))}
            >
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[12px] font-bold",
                  side === "Dr" ? "bg-brand-100 text-brand-800" : "bg-accent-100 text-accent-800",
                )}
              >
                {side}
              </span>
              <span className="flex-1 text-ink-800">{l}</span>
              <span className="tabular font-semibold text-ink-900">{rupees(v as number)}</span>
            </div>
          ))}
          <div
            className="mt-3 rounded-xl bg-brand-50 px-3 py-3 text-center text-[15px] font-semibold text-brand-800"
            style={pop(seg(p, 0.88, 0.94))}
          >
            Debit {rupees(inv.total)} = Credit {rupees(inv.total)} ✓
          </div>
        </div>
      </AppWindow>
      <Cursor
        p={p}
        keys={[
          { at: 0, x: 900, y: 660 },
          { at: 0.08, x: 300, y: 222 },
          { at: 0.22, x: 300, y: 222 },
          { at: 0.29, x: 455, y: 346 },
          { at: 0.42, x: 455, y: 346 },
          { at: 0.61, x: 680, y: 514 },
          { at: 0.68, x: 680, y: 514 },
          { at: 0.82, x: 1040, y: 470 },
        ]}
        clicks={[0.09, 0.3, 0.63]}
      />
    </>
  );
}

const statusMeta = {
  matched: { label: "Matched", cls: "bg-brand-50 text-brand-700" },
  differs: { label: "Differs", cls: "bg-amber-50 text-amber-800" },
  missingBooks: { label: "Not in books", cls: "bg-rose-50 text-rose-700" },
  missing2b: { label: "Not in 2B", cls: "bg-rose-50 text-rose-700" },
} as const;

function Comply(p: number) {
  const t2 = gstNov.twoB;
  const fx = seg(p, 0.04, 0.18);
  return (
    <>
      <AppWindow
        title="GroNiq · GSTR-2B reconciliation · November"
        style={{ left: 70, top: 56, width: 1140, height: 570, ...rise(seg(p, 0, 0.08)) }}
      >
        <div className="grid grid-cols-[340px_1fr] gap-6 p-6">
          <div>
            <div className="grid h-[150px] place-items-center rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50/60 text-center">
              <div>
                <p className="text-[15px] font-semibold text-brand-800">Upload GSTR-2B</p>
                <p className="text-[13px] text-ink-500">JSON from the GST portal</p>
              </div>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-brand-500" style={{ width: `${seg(p, 0.2, 0.3) * 100}%` }} />
            </div>
            <p className="mt-1.5 h-5 text-[13px] text-ink-500" style={{ opacity: seg(p, 0.2, 0.22) }}>
              {p < 0.3 ? "Reading 44 supplier bills…" : "44 bills read · matched in 2 seconds"}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Matched", t2.matched, "text-brand-700 bg-brand-50"],
                ["Differ", t2.differs, "text-amber-800 bg-amber-50"],
                ["Missing", t2.missingInBooks + t2.missingIn2B, "text-rose-700 bg-rose-50"],
              ].map(([l, v, c], i) => (
                <div
                  key={l as string}
                  className={cn("rounded-xl px-3 py-3 text-center", c as string)}
                  style={pop(seg(p, 0.64 + i * 0.04, 0.72 + i * 0.04))}
                >
                  <p className="tabular text-[30px] font-bold">
                    {Math.round((v as number) * seg(p, 0.64 + i * 0.04, 0.76 + i * 0.04))}
                  </p>
                  <p className="text-[12px] font-semibold uppercase">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-night-900 px-4 py-4 text-white" style={rise(seg(p, 0.8, 0.86))}>
              <p className="text-[13px] text-white/70">Net GST to pay · November</p>
              <p className="tabular text-[30px] font-bold">{countRs(gstNov.net, seg(p, 0.8, 0.9))}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="grid grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr_0.9fr] bg-surface px-4 py-2.5 text-[12px] font-semibold tracking-wide text-ink-500 uppercase">
              <span>Supplier</span>
              <span>Bill</span>
              <span className="text-right">In 2B</span>
              <span className="text-right">In books</span>
              <span className="text-right">Status</span>
            </div>
            {gstr2bSample.map((r, i) => {
              const row = r.portal ?? r.books!;
              const m = statusMeta[r.status];
              return (
                <div
                  key={row[1]}
                  className="grid grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr_0.9fr] items-center border-t border-line px-4 py-3 text-[15px]"
                  style={rise(seg(p, 0.3 + i * 0.045, 0.36 + i * 0.045))}
                >
                  <span className="font-medium text-ink-900">{row[0]}</span>
                  <span className="font-mono text-[13px] text-ink-500">{row[1]}</span>
                  <span className="tabular text-right text-ink-700">{r.portal?.[2] ?? "—"}</span>
                  <span className="tabular text-right text-ink-700">{r.books?.[2] ?? "—"}</span>
                  <span className="text-right">
                    <span
                      className={cn("inline-block rounded-full px-2.5 py-0.5 text-[12px] font-semibold", m.cls)}
                      style={pop(seg(p, 0.34 + i * 0.045, 0.4 + i * 0.045))}
                    >
                      {m.label}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </AppWindow>
      <div
        className="absolute z-40 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[14px] font-semibold text-ink-800 shadow-2xl ring-1 ring-brand-200"
        style={{ left: 40 + fx * 120, top: 600 - fx * 400, opacity: p < 0.2 ? 1 : 1 - seg(p, 0.2, 0.24) }}
      >
        <span className="rounded-md bg-brand-600 px-1.5 py-0.5 font-mono text-[11px] text-white">JSON</span>
        GSTR2B_Nov2026.json
      </div>
      <Cursor
        p={p}
        keys={[
          { at: 0, x: 250, y: 640 },
          { at: 0.04, x: 250, y: 632 },
          { at: 0.18, x: 370, y: 232 },
          { at: 0.3, x: 370, y: 232 },
          { at: 0.5, x: 1000, y: 330 },
          { at: 0.8, x: 300, y: 520 },
        ]}
        clicks={[0.19]}
      />
    </>
  );
}

function Understand(p: number) {
  const max = Math.max(...monthlySales);
  const kpis = [
    {
      l: "Sales, year to date",
      v: totals.salesYtd,
      s: `+${totals.salesGrowthVsLastYear} vs last year`,
      c: "border-l-brand-500",
    },
    { l: "Net profit", v: totals.netProfit, s: "22.1% margin", c: "border-l-accent-500" },
    { l: "Receivables", v: totals.receivable, s: `${rupees(totals.overdue)} past due`, c: "border-l-rose-500" },
    { l: "Cash & bank", v: totals.cashAndBank, s: "3 accounts", c: "border-l-amber-500" },
  ];
  const bridge = profitBridge.filter((b) => b.kind === "total");
  return (
    <AppWindow
      title="GroNiq · Dashboard · Kesar Demo Industries"
      style={{ left: 70, top: 56, width: 1140, height: 570, ...rise(seg(p, 0, 0.08)) }}
    >
      <div className="p-6">
        <div className="grid grid-cols-4 gap-4">
          {kpis.map((k, i) => (
            <div
              key={k.l}
              className={cn("rounded-xl border border-l-4 border-line bg-white px-4 py-3", k.c)}
              style={rise(seg(p, 0.03 + i * 0.04, 0.12 + i * 0.04))}
            >
              <p className="text-[12px] font-semibold tracking-wide text-ink-500 uppercase">{k.l}</p>
              <p className="tabular mt-1 text-[25px] font-bold text-ink-900">
                {countRs(k.v, seg(p, 0.08 + i * 0.04, 0.36))}
              </p>
              <p className="text-[13px] text-ink-500">{k.s}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-[1.45fr_1fr] gap-5">
          <div className="rounded-2xl border border-line p-5" style={rise(seg(p, 0.25, 0.32))}>
            <p className="text-[15px] font-semibold text-ink-900">Sales by month, ₹ lakh</p>
            <div className="mt-4 flex h-[230px] items-end gap-3">
              {monthlySales.map((v, i) => {
                const g = seg(p, 0.3 + i * 0.03, 0.42 + i * 0.03);
                return (
                  <div key={months[i]} className="flex h-full flex-1 flex-col items-center justify-end">
                    <span
                      className="mb-1 text-[12px] font-semibold text-ink-600"
                      style={{ opacity: seg(p, 0.42 + i * 0.03, 0.46 + i * 0.03) }}
                    >
                      {v}
                    </span>
                    <div
                      className={cn("w-full rounded-t-lg", i === 7 ? "bg-accent-500" : "bg-brand-400")}
                      style={{ height: `${(v / max) * 82 * g}%` }}
                    />
                    <span className="mt-1.5 text-[13px] text-ink-500">{months[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-accent-200 bg-accent-50 p-4" style={rise(seg(p, 0.6, 0.68))}>
              <p className="text-[13px] font-bold text-accent-800">GroNiq AI insight</p>
              <p className="mt-1 text-[16px] leading-snug text-ink-800">
                Sales are up 45% since April. November was your best month at ₹52.4 lakh.
              </p>
            </div>
            <div className="rounded-2xl border border-line p-4" style={rise(seg(p, 0.66, 0.72))}>
              <p className="text-[14px] font-semibold text-ink-900">Profit bridge, year to date</p>
              <div className="mt-3 space-y-2.5">
                {bridge.map((b, i) => (
                  <div key={b.label} className="flex items-center gap-3 text-[14px]">
                    <span className="w-24 text-ink-600">{b.label}</span>
                    <div className="h-5 flex-1 rounded bg-surface">
                      <div
                        className={cn(
                          "h-full rounded",
                          i === 0 ? "bg-brand-400" : i === 1 ? "bg-brand-600" : "bg-accent-500",
                        )}
                        style={{
                          width: `${(b.value / bridge[0].value) * 100 * seg(p, 0.7 + i * 0.05, 0.82 + i * 0.05)}%`,
                        }}
                      />
                    </div>
                    <span className="tabular w-20 text-right font-semibold text-ink-900">₹{b.value} L</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

function Ask(p: number) {
  const askedOut = p > 0.42;
  return (
    <>
      <div
        className="absolute top-[300px] left-1/2 flex -translate-x-1/2 items-center gap-3 text-white"
        style={{ ...pop(seg(p, 0, 0.08)), opacity: 1 - seg(p, 0.1, 0.16) }}
      >
        {["Alt", "K"].map((k, i) => (
          <span key={k} className="flex items-center gap-3">
            {i > 0 && <span className="text-[40px] font-bold text-white/60">+</span>}
            <span className="rounded-2xl border-b-[6px] border-white/40 bg-white/15 px-7 py-4 font-mono text-[44px] font-bold">
              {k}
            </span>
          </span>
        ))}
      </div>
      <AppWindow
        title="GroNiq AI · your accounts assistant"
        right={<span className="text-[12px] text-ink-500">Kesar Demo Industries · dummy data</span>}
        style={{ left: 200, top: 40, width: 760, height: 590, ...rise(seg(p, 0.12, 0.2)) }}
      >
        <div className="flex h-[548px] flex-col">
          <div className="flex-1 space-y-3 overflow-hidden p-5">
            {askedOut && (
              <div className="flex justify-end" style={rise(seg(p, 0.42, 0.46))}>
                <span className="max-w-[80%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-[16px] text-white">
                  {ASK}
                </span>
              </div>
            )}
            {p > 0.46 && p < 0.56 && (
              <div className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-[15px] text-ink-600">
                <Dots p={p} /> {askAnswer.reading}…
              </div>
            )}
            {p >= 0.56 && (
              <div className="rounded-2xl border border-line p-4" style={rise(seg(p, 0.56, 0.62))}>
                <p className="text-[15.5px] leading-relaxed text-ink-800">{askAnswer.summary}</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {askAnswer.stats.map((s, i) => (
                    <div
                      key={s.label}
                      className="rounded-xl bg-surface px-3 py-2"
                      style={pop(seg(p, 0.6 + i * 0.03, 0.66 + i * 0.03))}
                    >
                      <p className="text-[11px] font-semibold tracking-wide text-ink-500 uppercase">{s.label}</p>
                      <p
                        className={cn(
                          "tabular text-[17px] font-bold",
                          s.tone === "warn" ? "text-rose-600" : "text-ink-900",
                        )}
                      >
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 overflow-hidden rounded-xl border border-line text-[14px]">
                  {askAnswer.table!.rows.map((r, i) => (
                    <div
                      key={r[0]}
                      className="grid grid-cols-[1.4fr_1fr_1fr] border-t border-line px-3 py-1.5 first:border-0"
                      style={rise(seg(p, 0.68 + i * 0.03, 0.72 + i * 0.03), 8)}
                    >
                      <span className="text-ink-800">{r[0]}</span>
                      <span className="tabular text-right text-ink-700">{r[1]}</span>
                      <span
                        className={cn(
                          "tabular text-right",
                          r[2] === "—" ? "text-ink-400" : "font-semibold text-rose-600",
                        )}
                      >
                        {r[2]}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  className="mt-3 inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[13px] font-semibold text-brand-700"
                  style={pop(seg(p, 0.86, 0.9))}
                >
                  ↗ Open {askAnswer.source.label}
                </span>
              </div>
            )}
          </div>
          <div className="border-t border-line p-4">
            <div className="flex h-12 items-center rounded-2xl border-2 border-brand-200 px-4 text-[16px] text-ink-900">
              <span className="flex-1">
                {askedOut ? (
                  <span className="text-ink-400">Ask anything about your books…</span>
                ) : (
                  typed(ASK, seg(p, 0.2, 0.4))
                )}
              </span>
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-full text-white",
                  p > 0.41 && p < 0.44 ? "bg-accent-700" : "bg-accent-600",
                )}
              >
                ↑
              </span>
            </div>
          </div>
        </div>
      </AppWindow>
      <div className="absolute top-[120px] left-[990px] w-[240px] space-y-3">
        {[
          "Reads only, never edits",
          "Answers within your rights",
          "Links every figure to its report",
          "English, Hindi, Gujarati",
        ].map((x, i) => (
          <div
            key={x}
            className="rounded-xl bg-white/10 px-4 py-3 text-[15px] font-medium text-white ring-1 ring-white/15"
            style={slideX(seg(p, 0.66 + i * 0.05, 0.74 + i * 0.05), 40)}
          >
            <span className="mr-2 text-sun-400">✓</span>
            {x}
          </div>
        ))}
      </div>
      <Cursor
        p={p}
        keys={[
          { at: 0, x: 1100, y: 660 },
          { at: 0.18, x: 1100, y: 660 },
          { at: 0.38, x: 912, y: 596 },
          { at: 0.5, x: 912, y: 596 },
          { at: 0.84, x: 360, y: 545 },
        ]}
        clicks={[0.41, 0.86]}
      />
    </>
  );
}

function Control(p: number) {
  const steps = [
    { r: "Team Leader", t: "10:12" },
    { r: "Taxation", t: "11:40" },
    { r: "Account HOD", t: "14:05" },
    { r: "Treasury", t: "16:30" },
  ];
  const prog = seg(p, 0.12, 0.78);
  const xs = [150, 420, 690, 960];
  return (
    <AppWindow
      title={`GroNiq · Payment requisition ${req.no}`}
      style={{ left: 70, top: 56, width: 1140, height: 570, ...rise(seg(p, 0, 0.08)) }}
    >
      <div className="relative h-[530px] p-6">
        <div className="flex items-end justify-between" style={rise(seg(p, 0.04, 0.1))}>
          <div>
            <p className="text-[14px] font-semibold tracking-wide text-ink-500 uppercase">Pay supplier</p>
            <p className="text-[28px] font-bold text-ink-900">{req.supplier}</p>
          </div>
          <p className="tabular text-[34px] font-bold text-ink-900">{rupees(req.amount)}</p>
        </div>
        <div className="absolute top-[200px] right-[120px] left-[150px] h-1.5 rounded-full bg-line">
          <div className="h-full rounded-full bg-brand-500" style={{ width: `${prog * 100}%` }} />
          <span
            className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-linear-to-br from-brand-400 to-brand-600 text-[18px] font-bold text-white shadow-lg ring-4 ring-white"
            style={{ left: `${prog * 100}%`, opacity: p > 0.1 && p < 0.86 ? 1 : 0 }}
          >
            ₹
          </span>
        </div>
        {steps.map((s, i) => {
          const done = prog >= i / 3 - 0.001 && p > 0.12 + i * 0.001;
          return (
            <div
              key={s.r}
              className="absolute top-[160px] flex w-[160px] -translate-x-1/2 flex-col items-center text-center"
              style={{ left: xs[i] }}
            >
              <span
                className={cn(
                  "grid size-20 place-items-center rounded-full text-[26px] font-bold shadow-md ring-4 ring-white transition-colors",
                  done ? "bg-brand-600 text-white" : "bg-surface text-ink-500",
                )}
                style={{ transform: `scale(${done && prog - i / 3 < 0.05 ? 1.1 : 1})` }}
              >
                {done ? "✓" : i + 1}
              </span>
              <p className="mt-3 text-[17px] font-semibold text-ink-900">{s.r}</p>
              <p className="text-[14px] text-ink-500" style={{ opacity: done ? 1 : 0 }}>
                Approved · {s.t}
              </p>
            </div>
          );
        })}
        <div className="absolute right-6 bottom-6 left-6 grid grid-cols-[1fr_380px] gap-5">
          <div className="rounded-2xl border border-line p-4">
            <p className="text-[13px] font-semibold tracking-wide text-ink-500 uppercase">Audit log</p>
            <div className="mt-2 space-y-1 font-mono text-[13.5px] text-ink-700">
              {steps.map((s, i) => (
                <p key={s.r} style={{ opacity: prog >= i / 3 ? 1 : 0 }}>
                  {s.t} · {s.r} approved {req.no}
                </p>
              ))}
            </div>
          </div>
          <div
            className="grid place-items-center rounded-2xl bg-brand-700 p-4 text-center text-white"
            style={pop(seg(p, 0.82, 0.9))}
          >
            <div>
              <p className="text-[14px] text-white/80">Paid after four approvals</p>
              <p className="text-[19px] font-bold">
                {rupees(req.amount)} from {req.bank}
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

function Outro(p: number) {
  const words = ["Record.", "Comply.", "Understand.", "Ask."];
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="flex gap-6">
        {words.map((w, i) => (
          <span
            key={w}
            className={cn("text-[54px] font-bold tracking-tight", i === 3 ? "text-sun-300" : "text-white")}
            style={pop(seg(p, i * 0.08, 0.12 + i * 0.08))}
          >
            {w}
          </span>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-4" style={rise(seg(p, 0.4, 0.55))}>
        <img src="/brand/groniq-mark.webp" alt="" width={72} height={72} className="size-[72px] object-contain" />
        <span className="text-[40px] font-bold text-white">GroNiq</span>
        <span className="rounded-lg bg-accent-400 px-2.5 py-0.5 text-[22px] font-bold text-night-950">+AI</span>
      </div>
      <div className="mt-8 flex items-center gap-4" style={rise(seg(p, 0.58, 0.72))}>
        <span className="rounded-full bg-sun-400 px-7 py-3.5 text-[20px] font-bold text-night-950">
          Book a free demo
        </span>
        <span className="rounded-full px-7 py-3.5 text-[20px] font-semibold text-white ring-2 ring-white/30">
          Try the Free demo
        </span>
      </div>
      <p className="mt-8 text-[15px] text-white/55" style={{ opacity: seg(p, 0.7, 0.85) }}>
        All figures shown are dummy data for an invented company, Kesar Demo Industries.
      </p>
    </div>
  );
}

const pastDue = topCustomers.filter((c) => c.overdue).length;

export const productScenes: Scene[] = [
  { id: "intro", chapter: "Intro", duration: 4200, render: Intro },
  {
    id: "record",
    chapter: "Record",
    caption: "Raise a GST invoice. GroNiq posts the ledger for you.",
    duration: 9500,
    render: Record,
  },
  {
    id: "comply",
    chapter: "Comply",
    caption: "Upload GSTR-2B. Every supplier bill is matched in seconds.",
    duration: 8500,
    render: Comply,
  },
  {
    id: "understand",
    chapter: "Understand",
    caption: "A live dashboard: sales, profit, dues and cash, as you post.",
    duration: 9000,
    render: Understand,
  },
  {
    id: "ask",
    chapter: "Ask",
    caption: `Ask in plain words. GroNiq AI names the ${pastDue} customers holding past-due money.`,
    duration: 10500,
    render: Ask,
  },
  {
    id: "control",
    chapter: "Control",
    caption: "Four approvals before any rupee leaves. Every step logged.",
    duration: 7500,
    render: Control,
  },
  { id: "outro", chapter: "Get started", duration: 5200, render: Outro },
];

export function ProductFilm({ className, autoPlay }: { className?: string; autoPlay?: boolean }) {
  return (
    <Film
      id="product"
      title="GroNiq: the product in 50 seconds"
      scenes={productScenes}
      className={className}
      autoPlay={autoPlay}
    />
  );
}
