"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { DemoInvoice } from "@/content/demo-data";
import { inr } from "@/lib/format";
import { customerBranch, customerNames } from "./model";

const rs = (n: number) => inr(n, { paise: false });

/** A small GST invoice form. Posting adds it to this browser session only. */
export function NewInvoiceDialog({
  invoiceNo,
  onClose,
  onPost,
}: {
  invoiceNo: string;
  onClose: () => void;
  onPost: (inv: DemoInvoice) => void;
}) {
  const [customer, setCustomer] = useState(customerNames[0]);
  const [item, setItem] = useState("Pump sets");
  const [qty, setQty] = useState(4);
  const [rate, setRate] = useState(25000);
  const [gst, setGst] = useState(18);
  const first = useRef<HTMLSelectElement>(null);
  const id = useId();

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const taxable = Math.max(0, qty) * Math.max(0, rate);
  const tax = Math.round((taxable * gst) / 100);
  const half = Math.round(tax / 2);
  // Kesar Demo Industries is in Gujarat. Indore (Madhya Pradesh) customers are inter-state: IGST.
  const interState = customerBranch[customer] === "Indore";

  const post = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taxable) return;
    onPost({
      no: invoiceNo,
      date: "30 Nov",
      customer,
      branch: customerBranch[customer],
      taxable,
      gstRate: gst,
      status: "Unpaid",
      eway: taxable + tax > 50000 ? "Added" : "Not needed",
    });
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-night-950/50 p-4" onMouseDown={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-t`}
        onSubmit={post}
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <p id={`${id}-t`} className="text-lg font-bold text-ink-900">
              New sales invoice
            </p>
            <p className="font-mono text-xs text-ink-500">{invoiceNo} · 30 Nov 2026 · dummy data</p>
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

        <div className="mt-5 grid grid-cols-2 gap-3">
          <label className="col-span-2 text-sm font-medium text-ink-700">
            Customer
            <select
              ref={first}
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-line bg-white px-3 text-ink-900 outline-none focus:border-brand-500"
            >
              {customerNames.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <span className="mt-1 block text-xs font-normal text-ink-500">
              Branch: {customerBranch[customer]} ·{" "}
              {interState ? "Madhya Pradesh, other state, so IGST" : "Gujarat, same state, so CGST + SGST"}
            </span>
          </label>
          <label className="col-span-2 text-sm font-medium text-ink-700">
            Item
            <input
              value={item}
              onChange={(e) => setItem(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-line px-3 text-ink-900 outline-none focus:border-brand-500"
            />
          </label>
          <label className="text-sm font-medium text-ink-700">
            Quantity
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="tabular mt-1 h-10 w-full rounded-xl border border-line px-3 text-ink-900 outline-none focus:border-brand-500"
            />
          </label>
          <label className="text-sm font-medium text-ink-700">
            Rate (₹)
            <input
              type="number"
              min={0}
              step={500}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="tabular mt-1 h-10 w-full rounded-xl border border-line px-3 text-ink-900 outline-none focus:border-brand-500"
            />
          </label>
          <fieldset className="col-span-2">
            <legend className="text-sm font-medium text-ink-700">GST rate</legend>
            <div className="mt-1 flex gap-2">
              {[5, 12, 18, 28].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setGst(r)}
                  aria-pressed={gst === r}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold ${gst === r ? "bg-brand-600 text-white" : "bg-surface text-ink-700 hover:bg-line"}`}
                >
                  {r}%
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <dl className="mt-5 space-y-1.5 rounded-2xl bg-surface p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-600">
              {item || "Item"} × {qty}
            </dt>
            <dd className="tabular">{rs(taxable)}</dd>
          </div>
          {interState ? (
            <div className="flex justify-between">
              <dt className="text-ink-600">IGST {gst}%</dt>
              <dd className="tabular">{rs(tax)}</dd>
            </div>
          ) : (
            <>
              <div className="flex justify-between">
                <dt className="text-ink-600">CGST {gst / 2}%</dt>
                <dd className="tabular">{rs(half)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-600">SGST {gst / 2}%</dt>
                <dd className="tabular">{rs(tax - half)}</dd>
              </div>
            </>
          )}
          <div className="flex justify-between border-t border-line pt-1.5 font-bold text-ink-900">
            <dt>Total</dt>
            <dd className="tabular">{rs(taxable + tax)}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-ink-500">Saved only in this browser tab. Nothing is sent anywhere.</p>
          <button
            type="submit"
            disabled={!taxable}
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            Post invoice
          </button>
        </div>
      </form>
    </div>
  );
}
