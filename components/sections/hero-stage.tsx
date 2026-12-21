"use client";

import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Files,
  Hourglass,
  MessageCircle,
  PartyPopper,
  ReceiptText,
  Sparkles,
  TriangleAlert,
  UserX,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { cn } from "@/lib/cn";
import { inr, inrShort } from "@/lib/format";
import { useReducedMotion } from "@/lib/reduced-motion";
import { bankAccounts, demoCompany, gstNov, recentInvoices, topCustomers, totals } from "@/content/demo-data";

/**
 * The home hero's product story, told in six chapters (problem, record, comply, ask, phone, result).
 * Each scene is built from the sample books in content/demo-data.ts and is labelled "Sample data".
 * `HeroStage` is the window for tablets and desktops; `HeroPhone` is the phone-shaped, stories-style
 * version for phones. Both move on by themselves, pause on a mouse over (window) or a finger held
 * (phone), and can be jumped around. Reduced motion: no autoplay, the first chapter is shown finished.
 */

/**
 * The story, end to end: the owner's problem, then four things GroNiq fixes (each with its own
 * problem and fix line), then the result. `ms` is how long each chapter stays on screen.
 */
const PAIRS = [
  { pain: "Bills typed again and again", fix: "Post once. Books, GST and ledgers update." },
  { pain: "GST deadline panic every month", fix: "Returns ready from your books. 2B matched." },
  { pain: "Nobody is sure who owes us", fix: "Ask in your language. Get the list." },
  { pain: "Answers wait for the accountant", fix: "Ask on the app or WhatsApp, any time." },
] as const;

const SCENES = [
  { id: "problem", label: "Problem", icon: TriangleAlert, ms: 6500 },
  { id: "bill", label: "Record", icon: ReceiptText, ms: 7000, pair: 0 },
  { id: "gst", label: "Comply", icon: FileCheck2, ms: 7000, pair: 1 },
  { id: "ask", label: "Ask", icon: Sparkles, ms: 7500, pair: 2 },
  { id: "wa", label: "Phone", icon: MessageCircle, ms: 6500, pair: 3 },
  { id: "result", label: "Result", icon: PartyPopper, ms: 7500 },
] as const;

const LANGS = [
  {
    id: "en",
    chip: "English",
    q: "Who should we chase for payment?",
    head: (n: number) => `${n} customers are overdue`,
    word: "overdue",
    cta: "Remind on WhatsApp",
  },
  {
    id: "hi",
    chip: "हिंदी",
    q: "किससे पेमेंट माँगना है?",
    head: (n: number) => `${n} ग्राहकों का भुगतान बाकी है`,
    word: "बकाया",
    cta: "WhatsApp पर रिमाइंड करें",
  },
  {
    id: "gu",
    chip: "ગુજરાતી",
    q: "કોની પાસેથી પેમેન્ટ માગવું છે?",
    head: (n: number) => `${n} ગ્રાહકોનું પેમેન્ટ બાકી છે`,
    word: "બાકી",
    cta: "WhatsApp પર રિમાઇન્ડર મોકલો",
  },
] as const;

const at = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Ask({ lang, onPick }: { lang: number; onPick: (i: number) => void }) {
  const L = LANGS[lang];
  const rows = [...topCustomers].filter((c) => c.overdue > 0).sort((a, b) => b.overdue - a.overdue);
  const max = rows[0].overdue;
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Language">
        {LANGS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            onClick={() => onPick(i)}
            aria-pressed={i === lang}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold transition",
              i === lang
                ? "border-sun-400 bg-sun-400 text-night-950"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
            )}
          >
            {l.chip}
          </button>
        ))}
      </div>

      <div className="flex justify-end">
        <p className="max-w-full rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-sm font-medium text-white sm:text-[15px]">
          <span className="hs-type" style={{ "--n": L.q.length, "--w": `${L.q.length + 1}ch` } as CSSProperties}>
            {L.q}
          </span>
        </p>
      </div>

      <div
        className="animate-rise-in rounded-2xl rounded-bl-md border border-white/12 bg-white/6 p-3.5 sm:p-4"
        style={at(1.9)}
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="grid size-6 place-items-center rounded-full bg-sun-400 text-night-950">
            <Sparkles className="size-3.5" aria-hidden />
          </span>
          {L.head(rows.length)}
        </p>
        <ul className="mt-3 space-y-2.5">
          {rows.slice(0, 4).map((c, i) => (
            <li key={c.name}>
              <div className="flex items-baseline justify-between gap-3 text-[13px]">
                <span className="truncate font-medium text-white/95">{c.name}</span>
                <span className="shrink-0 text-white/70">
                  {inrShort(c.overdue)} {L.word}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full origin-left animate-grow-x rounded-full bg-linear-to-r from-brand-400 to-sun-400"
                  style={{ width: `${(c.overdue / max) * 100}%`, ...at(2.4 + i * 0.25) }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 py-1 pr-3 pl-1 text-xs font-semibold text-white">
          <span
            className="grid size-5 animate-pop-in place-items-center rounded-full bg-accent-600 text-white"
            style={at(4.2)}
          >
            <Check className="size-3" strokeWidth={3.2} aria-hidden />
          </span>
          {L.cta}
        </p>
      </div>
    </div>
  );
}

function Bill() {
  const inv = recentInvoices[0];
  const gst = Math.round((inv.taxable * inv.gstRate) / 100);
  const half = gst / 2;
  return (
    <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-[1.25fr_1fr]">
      <div className="relative flex flex-col rounded-2xl bg-[#fff6d8] p-3.5 text-ink-900 shadow-[0_18px_36px_-16px_rgb(0_0_0/0.6)] sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[12px] font-bold tracking-wide uppercase">Tax invoice</p>
            <p className="mt-0.5 text-sm font-semibold">{inv.customer}</p>
            <p className="text-[12px] text-ink-600">
              {inv.no} · {inv.branch}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-brand-600/15 px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap text-brand-700">
            E-way added
          </span>
        </div>
        <div className="mt-4 space-y-3.5 sm:space-y-4">
          {[62, 48, 56, 40, 52, 44].map((w, i) => (
            <div
              key={i}
              className={cn("flex animate-rise-in items-center justify-between gap-3", i > 2 && "max-sm:hidden")}
              style={at(0.1 + i * 0.2)}
            >
              <span className="h-2 rounded-full bg-ink-400/30" style={{ width: `${w}%` }} />
              <span className="h-2 w-[16%] rounded-full bg-ink-400/30" />
            </div>
          ))}
        </div>
        <div className="mt-auto space-y-1.5 border-t border-ink-400/30 pt-3 pb-9">
          {[
            ["Taxable value", inr(inv.taxable, { paise: false })],
            [`CGST ${inv.gstRate / 2}%`, inr(half, { paise: false })],
            [`SGST ${inv.gstRate / 2}%`, inr(half, { paise: false })],
          ].map(([k, v], i) => (
            <div key={k} className="flex justify-between text-[13px] animate-rise-in" style={at(0.4 + i * 0.35)}>
              <span className="text-ink-600">{k}</span>
              <span className="font-semibold">{v}</span>
            </div>
          ))}
          <div
            className="flex justify-between border-t border-ink-400/30 pt-2 text-sm font-bold animate-rise-in"
            style={at(1.6)}
          >
            <span>Total</span>
            <span>{inr(inv.taxable + gst, { paise: false })}</span>
          </div>
        </div>
        <span
          className="hs-stamp absolute right-3 bottom-3 rounded-md border-2 border-sun-500 px-2 py-0.5 text-[12px] font-extrabold tracking-wider text-sun-600 uppercase"
          style={{ ...at(2.3), transform: "rotate(-10deg)" }}
        >
          Posted
        </span>
      </div>
      <div className="flex flex-col justify-center gap-2.5 max-sm:flex-row max-sm:flex-wrap max-sm:gap-2">
        <p className="text-[12px] font-semibold tracking-wider text-white/60 uppercase max-sm:hidden">
          Updated for you
        </p>
        {["Sales ledger", "GST payable", `${inv.customer} account`, "GSTR-1"].map((t, i) => (
          <div
            key={t}
            className={cn(
              i > 1 && "max-sm:hidden",
              "flex animate-rise-in items-center gap-2.5 rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-[13px] font-medium text-white max-sm:gap-2 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-xs",
            )}
            style={at(2.8 + i * 0.4)}
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-600">
              <Check className="size-3" strokeWidth={3.2} aria-hidden />
            </span>
            <span className="truncate">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Gst() {
  const t = gstNov.twoB;
  const total = t.matched + t.differs + t.missingInBooks + t.missingIn2B;
  const segs = [
    { n: t.matched, label: "Matched", c: "bg-accent-600" },
    { n: t.differs, label: "Differs", c: "bg-sun-400" },
    { n: t.missingInBooks, label: "Missing in books", c: "bg-rose-400" },
    { n: t.missingIn2B, label: "Missing in 2B", c: "bg-violet-400" },
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-3.5">
      <div className="grid grid-cols-2 gap-2.5">
        {["GSTR-1", "GSTR-3B", "E-way bill", "TDS"].map((n, i) => (
          <div
            key={n}
            className="flex animate-rise-in items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/6 px-3 py-2.5"
            style={at(0.2 + i * 0.3)}
          >
            <span className="text-sm font-semibold text-white">{n}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-300">
              <span className="max-md:hidden">Ready</span>
              <span
                className="grid size-5 animate-pop-in place-items-center rounded-full bg-accent-600 text-white"
                style={at(0.7 + i * 0.3)}
              >
                <Check className="size-3" strokeWidth={3.2} aria-hidden />
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="animate-rise-in rounded-2xl border border-white/12 bg-white/6 p-3.5 sm:p-4" style={at(1.6)}>
        <p className="text-sm font-semibold text-white">GSTR-2B: your bills against the portal</p>
        <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-white/10">
          {segs.map((s, i) => (
            <div
              key={s.label}
              className={cn("h-full origin-left animate-grow-x", s.c)}
              style={{ width: `${(s.n / total) * 100}%`, ...at(2.0 + i * 0.3) }}
            />
          ))}
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-white/85">
          {segs.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className={cn("size-2.5 shrink-0 rounded-full", s.c)} />
              <span className="truncate">
                {s.n} {s.label.toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="animate-rise-in text-sm text-white/80" style={at(3.4)}>
        Net GST to pay this month: <strong className="text-sun-300">{inrShort(gstNov.net)}</strong>, already worked out.
      </p>
    </div>
  );
}

function WhatsApp() {
  const [icici, baroda, cash] = bankAccounts;
  return (
    <div className="mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-white/12 bg-night-950/70">
      <div className="flex items-center gap-2.5 bg-[#0b7d6a] px-3.5 py-2.5 text-white">
        <span className="grid size-7 place-items-center rounded-full bg-white/20">
          <MessageCircle className="size-4" aria-hidden />
        </span>
        <span className="text-sm font-semibold">GroNiq on WhatsApp</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 p-3.5">
        <p
          className="ml-auto max-w-[80%] animate-pop-in rounded-2xl rounded-tr-md bg-[#144d44] px-3 py-2 text-sm text-white"
          style={at(0.4)}
        >
          Bank balance kitna hai?
        </p>
        <div
          className="max-w-[88%] animate-pop-in rounded-2xl rounded-tl-md bg-white/10 px-3 py-2.5 text-sm text-white"
          style={at(1.6)}
        >
          <p className="font-semibold">Cash &amp; bank today: {inrShort(totals.cashAndBank)}</p>
          <ul className="mt-1.5 space-y-0.5 text-[13px] text-white/80">
            <li>ICICI: {inrShort(icici.balance)}</li>
            <li>Bank of Baroda: {inrShort(baroda.balance)}</li>
            <li>Cash in hand: {inrShort(cash.balance)}</li>
          </ul>
        </div>
        <p className="animate-rise-in text-center text-xs text-white/60" style={at(2.8)}>
          Same books. Same answers. On the phone you already use.
        </p>
      </div>
    </div>
  );
}

function Problem() {
  const pains = [
    { icon: Files, t: "Bills in files, Excel and WhatsApp" },
    { icon: CalendarClock, t: "A GST due date every month" },
    { icon: UserX, t: "Who owes us? Nobody is sure" },
    { icon: Hourglass, t: "Answers wait for the accountant" },
  ];
  return (
    <div className="flex h-full flex-col gap-3">
      {/* a messy desk */}
      <div className="relative h-28 shrink-0 sm:h-40" aria-hidden>
        {[
          { l: "4%", r: -8, d: 0 },
          { l: "20%", r: 5, d: 0.8 },
          { l: "36%", r: -3, d: 1.6 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute top-2 h-24 w-[7.5rem] animate-float rounded-lg bg-[#fff6d8] p-2 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.7)] sm:h-32 sm:w-36 sm:p-3"
            style={{ left: p.l, rotate: `${p.r}deg`, animationDelay: `${p.d}s` }}
          >
            <span className="block h-1.5 w-[70%] rounded-full bg-ink-400/35" />
            <span className="mt-2 block h-1.5 w-[50%] rounded-full bg-ink-400/35" />
            <span className="mt-2 block h-1.5 w-[62%] rounded-full bg-ink-400/35" />
            {i === 1 && (
              <span className="absolute -right-2 -bottom-2 rounded bg-rose-500 px-1.5 py-0.5 text-[12px] font-bold text-white">
                #REF!
              </span>
            )}
          </div>
        ))}
        <p
          className="absolute top-4 right-[4%] max-w-[9.5rem] sm:top-6 animate-rise-in rotate-3 rounded-xl rounded-bl-sm bg-white px-2.5 py-1.5 text-[13px] font-medium text-ink-900 shadow-lg"
          style={at(1.4)}
        >
          Payment kab aayega?
        </p>
        <span className="absolute right-[6%] bottom-0 inline-flex animate-pulse items-center gap-1.5 rounded-full bg-rose-500/90 px-2.5 py-1 text-xs font-bold text-white">
          <CalendarClock className="size-3.5" aria-hidden /> GST due soon
        </span>
      </div>

      <ul className="grid grid-cols-1 content-start gap-2 sm:grid-cols-2">
        {pains.map((p, i) => (
          <li
            key={p.t}
            className="flex animate-pop-in items-center gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2.5 text-[13px] sm:py-3.5 sm:text-sm font-medium text-white"
            style={at(0.5 + i * 0.5)}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-rose-500/20 text-rose-300">
              <p.icon className="size-4" aria-hidden />
            </span>
            {p.t}
          </li>
        ))}
      </ul>
      <p className="mt-auto animate-rise-in pb-4 text-center text-sm font-semibold text-sun-300" style={at(3)}>
        Sound familiar? Here is how it gets fixed.
      </p>
    </div>
  );
}

function Result() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <ul className="space-y-2">
        {PAIRS.map((p, i) => (
          <li
            key={p.pain}
            className="animate-rise-in rounded-xl border border-white/12 bg-white/6 px-3 py-2"
            style={at(0.2 + i * 0.55)}
          >
            <p className="flex items-center gap-2 text-[13px] text-white/55">
              <X className="size-3.5 shrink-0 text-rose-400" aria-hidden />
              <span className="hs-strike" style={at(0.7 + i * 0.55)}>
                {p.pain}
              </span>
            </p>
            <p className="mt-1 flex items-center gap-2 text-[13px] font-semibold text-white sm:text-sm">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-accent-600">
                <Check className="size-2.5" strokeWidth={3.4} aria-hidden />
              </span>
              {p.fix}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-auto animate-rise-in pb-4 text-center" style={at(2.9)}>
        <p className="text-sm font-semibold text-white">One system. One set of books. Every answer.</p>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/demo"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-sun-400 px-5 text-sm font-semibold text-night-950 shadow-[0_0_32px_-8px_rgb(251_193_77/0.7)] transition hover:bg-sun-300"
          >
            Book a live demo <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/sample-demo"
            className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition hover:bg-white/10 max-sm:hidden"
          >
            Try sample demo
          </Link>
        </div>
      </div>
    </div>
  );
}

/** The problem on one line, struck through, and the fix beside it: shown above each fixing chapter. */
function Caption({ pair }: { pair: number }) {
  const p = PAIRS[pair];
  return (
    <div className="mb-3 rounded-xl border border-white/10 bg-night-950/50 px-3 py-2">
      <p className="flex items-center gap-2 text-xs text-white/60">
        <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[12px] font-bold text-rose-300">Problem</span>
        <span className="hs-strike" style={at(0.6)}>
          {p.pain}
        </span>
      </p>
      <p className="mt-1 flex items-center gap-2 text-[13px] font-semibold text-white animate-rise-in" style={at(1.2)}>
        <span className="rounded bg-accent-600/90 px-1.5 py-0.5 text-[12px] font-bold text-white">GroNiq</span>
        {p.fix}
      </p>
    </div>
  );
}

/** The chapter state shared by the desktop window and the phone version. */
function useStory() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const lang = pick ?? round % LANGS.length;
  const n = SCENES.length;
  return {
    reduce,
    active,
    round,
    paused,
    setPaused,
    lang,
    setPick,
    go: (i: number) => {
      setActive(i);
      setPaused(false);
    },
    next: () => {
      if (active === n - 1) {
        setRound((r) => r + 1);
        setPick(null);
      }
      setActive((a) => (a + 1) % n);
    },
    prev: () => setActive((a) => (a - 1 + n) % n),
  };
}

/** The caption (for the fixing chapters) and the chapter's scene. */
function SceneView({ active, lang, onPick }: { active: number; lang: number; onPick: (i: number) => void }) {
  const sc = SCENES[active];
  return (
    <div className="flex h-full flex-col">
      {"pair" in sc && <Caption pair={sc.pair} />}
      <div className="min-h-0 flex-1">
        {active === 0 && <Problem />}
        {active === 1 && <Bill />}
        {active === 2 && <Gst />}
        {active === 3 && <Ask lang={lang} onPick={onPick} />}
        {active === 4 && <WhatsApp />}
        {active === 5 && <Result />}
      </div>
    </div>
  );
}

/** Tablets and desktops: a window with six tabs. */
export function HeroStage({ className }: { className?: string }) {
  const st = useStory();
  const { reduce, active, round, paused, lang } = st;

  return (
    <div
      className={cn("relative", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && st.setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && st.setPaused(false)}
    >
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.38),transparent)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[1.6rem] p-0.5 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.85)]">
        <div
          aria-hidden
          className="absolute -inset-[70%] animate-[spin_9s_linear_infinite] bg-[conic-gradient(from_0deg,rgb(255_255_255/0.12)_0_55%,#18a8a8_72%,#f8b030_88%,rgb(255_255_255/0.12)_100%)]"
        />
        <div className="relative rounded-[1.5rem] bg-night-900">
          {/* window bar */}
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-sun-400/80" />
            <span className="size-2.5 rounded-full bg-accent-500/80" />
            <span className="ml-2 truncate text-xs font-medium text-white/65">GroNiq · {demoCompany.name}</span>
            <span className="ml-auto shrink-0 rounded-full border border-sun-400/40 bg-sun-400/10 px-2 py-0.5 text-[12px] font-semibold text-sun-300">
              Sample data
            </span>
          </div>

          {/* tabs, each with its own progress bar */}
          <div role="tablist" aria-label="What GroNiq does" className="grid grid-cols-6 gap-1.5 px-3 pt-3">
            {SCENES.map((sc, i) => {
              const on = i === active;
              return (
                <button
                  key={sc.id}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => st.go(i)}
                  className={cn(
                    "group rounded-xl px-1 pt-2 pb-1.5 text-center transition",
                    on ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/6 hover:text-white",
                  )}
                >
                  <span className="flex items-center justify-center gap-1 text-[13px] font-semibold">
                    <sc.icon className={cn("size-4 shrink-0", on && "text-sun-400")} aria-hidden />
                    {sc.label}
                  </span>
                  <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/12">
                    {on && !reduce ? (
                      <span
                        key={`${round}-${active}`}
                        className="hs-progress block h-full origin-left rounded-full bg-sun-400"
                        style={{
                          animationDuration: `${sc.ms}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={st.next}
                      />
                    ) : (
                      <span
                        className={cn(
                          "block h-full rounded-full bg-sun-400",
                          i < active || (on && reduce) ? "w-full" : "w-0",
                        )}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="h-[29rem] overflow-hidden p-4 pb-6 lg:h-[32rem]">
            <div key={`${round}-${active}-${lang}`} className="h-full">
              <SceneView active={active} lang={lang} onPick={st.setPick} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Phones: the same story in a phone-shaped frame, built like a stories viewer. Segmented bars on top
 * show where you are, a swipe left or right (or the arrows) changes chapter, and holding a finger on
 * the screen pauses it. Meant to be seen at the top of the page, right under the headline.
 */
export function HeroPhone({ className }: { className?: string }) {
  const st = useStory();
  const { reduce, active, round, paused, lang } = st;
  const x0 = useRef<number | null>(null);
  const sc = SCENES[active];

  const onStart = (e: TouchEvent) => {
    x0.current = e.touches[0].clientX;
    st.setPaused(true);
  };
  const onEnd = (e: TouchEvent) => {
    st.setPaused(false);
    if (x0.current === null) return;
    const dx = e.changedTouches[0].clientX - x0.current;
    x0.current = null;
    if (dx < -45) st.next();
    else if (dx > 45) st.prev();
  };

  return (
    <div className={cn("relative mx-auto w-full max-w-[22rem] text-left", className)}>
      <div
        aria-hidden
        className="absolute -inset-4 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.42),transparent)] blur-2xl"
      />
      {/* the phone */}
      <div className="relative rounded-[2.6rem] border border-white/20 bg-night-950 p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-night-900">
          <div
            aria-hidden
            className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-night-950"
          />

          {/* stories bar: one segment per chapter */}
          <div className="flex gap-1 px-4 pt-9" role="group" aria-label="Chapters">
            {SCENES.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-label={`${c.label}, chapter ${i + 1} of ${SCENES.length}`}
                aria-current={i === active}
                onClick={() => st.go(i)}
                className="group -my-3 flex-1 py-3"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-white/15">
                  {i === active && !reduce ? (
                    <span
                      key={`${round}-${active}`}
                      className="hs-progress block h-full origin-left rounded-full bg-sun-400"
                      style={{ animationDuration: `${c.ms}ms`, animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={st.next}
                    />
                  ) : (
                    <span
                      className={cn(
                        "block h-full rounded-full bg-sun-400",
                        i < active || (i === active && reduce) ? "w-full" : "w-0",
                      )}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          {/* app header */}
          <div className="flex items-center gap-2.5 px-4 pt-3">
            <span className="grid size-8 place-items-center rounded-xl bg-sun-400/15 text-sun-400">
              <sc.icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-tight font-bold text-white">{sc.label}</p>
              <p className="truncate text-[12px] leading-tight text-white/60">
                Chapter {active + 1} of {SCENES.length} · {demoCompany.short}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-sun-400/40 bg-sun-400/10 px-2 py-0.5 text-[12px] font-semibold text-sun-300">
              Sample data
            </span>
          </div>

          {/* the chapter: swipe to change, hold to pause */}
          <div
            className="h-[30rem] touch-pan-y overflow-hidden px-3 pt-3 pb-2"
            onTouchStart={onStart}
            onTouchEnd={onEnd}
            onTouchCancel={() => st.setPaused(false)}
          >
            <div key={`${round}-${active}-${lang}`} className="h-full">
              <SceneView active={active} lang={lang} onPick={st.setPick} />
            </div>
          </div>

          {/* controls */}
          <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2">
            <button
              type="button"
              onClick={st.prev}
              aria-label="Previous chapter"
              className="grid size-11 place-items-center rounded-full bg-white/8 text-white active:bg-white/15"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <p className="text-[12px] font-medium text-white/60">Swipe, or hold to pause</p>
            <button
              type="button"
              onClick={st.next}
              aria-label="Next chapter"
              className="grid size-11 place-items-center rounded-full bg-sun-400 text-night-950 active:bg-sun-300"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
