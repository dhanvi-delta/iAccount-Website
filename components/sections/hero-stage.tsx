"use client";

import { BadgeCheck, FileText, Mic, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * The hero's product window: a question is typed, GroNiq AI answers, and the source report shows,
 * then the next question. It shows what the product does without invented rupee figures.
 */
type Scene = {
  q: string;
  lang: string;
  a: string;
  source: string;
  visual: "ageing" | "gst" | "profit";
};

const SCENES: Scene[] = [
  {
    q: "Which customers should we follow up for payment?",
    lang: "English",
    a: "Four customers have bills past due. I've ranked them by days overdue, oldest first.",
    source: "Receivables ageing",
    visual: "ageing",
  },
  {
    q: "Is mahine GST kitna bharna hai?",
    lang: "Hindi",
    a: "Your GSTR-3B payable is output GST minus the input credit you can claim. The full working is in the report.",
    source: "GSTR-3B summary",
    visual: "gst",
  },
  {
    q: "Which month had the best profit?",
    lang: "English",
    a: "Your best month is highlighted. Open any bar to see the profit and loss behind it.",
    source: "Profit & loss",
    visual: "profit",
  },
];

type Stage = "typing" | "thinking" | "answer";

export function HeroStage() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState<Stage>("typing");

  useEffect(() => {
    if (reduce) return;
    const s = SCENES[i];
    let t: ReturnType<typeof setTimeout>;
    if (stage === "typing") {
      t =
        typed < s.q.length ? setTimeout(() => setTyped((n) => n + 1), 34) : setTimeout(() => setStage("thinking"), 380);
    } else if (stage === "thinking") {
      t = setTimeout(() => setStage("answer"), 950);
    } else {
      t = setTimeout(() => {
        setI((n) => (n + 1) % SCENES.length);
        setTyped(0);
        setStage("typing");
      }, 5600);
    }
    return () => clearTimeout(t);
  }, [i, typed, stage, reduce]);

  const go = (n: number) => {
    setI(n);
    setTyped(0);
    setStage("typing");
  };

  const scene = SCENES[i];
  const shownStage: Stage = reduce ? "answer" : stage;
  const shownQ = reduce ? scene.q : scene.q.slice(0, typed);

  return (
    <div className="relative mx-auto hidden w-full max-w-[34rem] md:block lg:max-w-none">
      {/* Glow behind the window */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.35),rgb(36_156_192/0.12)_60%,transparent)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] bg-white text-ink-900 shadow-[0_50px_110px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/30">
        {/* Window bar */}
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-rose-300" />
            <span className="size-2.5 rounded-full bg-amber-300" />
            <span className="size-2.5 rounded-full bg-brand-300" />
          </span>
          <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-800">
            <Sparkles className="size-4 text-accent-600" aria-hidden /> GroNiq AI
          </p>
          <span className="ml-auto rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-500">
            Sample books
          </span>
        </div>

        {/* Conversation. Fixed height, so the window never jumps between questions. */}
        <div className="flex h-[21.5rem] flex-col gap-4 overflow-hidden px-5 py-5 sm:px-6">
          <div className="flex flex-col items-end gap-1">
            <span className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">{scene.lang}</span>
            <p className="max-w-[88%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-[15px] leading-snug text-white">
              {shownQ}
              {shownStage === "typing" && (
                <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-caret bg-white/90" />
              )}
            </p>
          </div>

          {shownStage === "thinking" && (
            <div className="flex items-center gap-2.5" aria-hidden>
              <Avatar />
              <span className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3.5">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="size-1.5 animate-float rounded-full bg-ink-400"
                    style={{ animationDelay: `${d * 0.15}s`, animationDuration: "0.9s" }}
                  />
                ))}
              </span>
            </div>
          )}

          {shownStage === "answer" && (
            <div key={i} className={cn("flex gap-2.5", !reduce && "animate-rise-in")} aria-live="polite">
              <Avatar />
              <div className="min-w-0 flex-1">
                <p className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3 text-[15px] leading-snug text-ink-800">
                  {scene.a}
                </p>
                <div className="mt-3 rounded-2xl border border-line bg-white p-4">
                  <Visual kind={scene.visual} animate={!reduce} />
                </div>
                <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-500">
                  <FileText className="size-4 text-brand-600" aria-hidden />
                  Source: <span className="font-semibold text-ink-800">{scene.source}</span>
                  <span className="ml-auto font-semibold text-brand-700">Open report →</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input and scene picker */}
        <div className="flex items-center gap-3 border-t border-line bg-surface px-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-400">
            <span className="truncate">Ask anything about your books…</span>
            <Mic className="ml-auto size-4 shrink-0" aria-hidden />
          </div>
          <div role="group" aria-label="Example questions" className="flex gap-1.5">
            {SCENES.map((s, n) => (
              <button
                key={s.q}
                type="button"
                onClick={() => go(n)}
                aria-label={`Show example ${n + 1}: ${s.q}`}
                aria-pressed={n === i}
                className="grid size-6 place-items-center"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    n === i ? "w-5 bg-brand-600" : "w-1.5 bg-ink-400/60",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status cards around the window (large screens) */}
      <div
        className="absolute -top-14 -right-3 hidden animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)] lg:flex xl:-right-8"
        style={{ animationDuration: "7s" }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <BadgeCheck className="size-5" aria-hidden />
        </span>
        <p className="text-sm leading-tight">
          <span className="block font-semibold text-ink-900">GSTR-2B</span>
          <span className="text-ink-500">Matched with your books</span>
        </p>
      </div>
      <div
        className="absolute -bottom-14 -left-3 hidden animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)] lg:flex xl:-left-10"
        style={{ animationDuration: "8s", animationDelay: "1.2s" }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-accent-50 text-accent-700">
          <ShieldCheck className="size-5" aria-hidden />
        </span>
        <p className="text-sm leading-tight">
          <span className="block font-semibold text-ink-900">Books tally</span>
          <span className="text-ink-500">Debit = Credit, every entry</span>
        </p>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-accent-400 text-night-950">
      <Sparkles className="size-4" aria-hidden />
    </span>
  );
}

/** Small pictures of the answer. They show the shape of the answer, not figures. */
function Visual({ kind, animate }: { kind: Scene["visual"]; animate: boolean }) {
  if (kind === "ageing") {
    const parts = [
      { w: "46%", c: "bg-brand-500", l: "0–30 days" },
      { w: "28%", c: "bg-sun-400", l: "31–60" },
      { w: "16%", c: "bg-accent-600", l: "61–90" },
      { w: "10%", c: "bg-rose-500", l: "90+" },
    ];
    return (
      <div>
        <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
          {parts.map((p, n) => (
            <span
              key={p.l}
              className={cn("h-full origin-left rounded-full", p.c, animate && "animate-grow-x")}
              style={{ width: p.w, animationDelay: `${n * 0.12}s` }}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-600">
          {parts.map((p) => (
            <li key={p.l} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", p.c)} aria-hidden /> {p.l}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "gst") {
    return (
      <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
        <span className="rounded-lg bg-brand-50 px-3 py-2 text-brand-700">Output GST</span>
        <span className="text-ink-400" aria-hidden>
          −
        </span>
        <span className="rounded-lg bg-accent-50 px-3 py-2 text-accent-800">Input credit</span>
        <span className="text-ink-400" aria-hidden>
          =
        </span>
        <span className="rounded-lg bg-ink-900 px-3 py-2 text-white">GST to pay</span>
      </div>
    );
  }
  const bars = [38, 52, 44, 64, 58, 80, 70, 92];
  const best = 7;
  const months = ["A", "M", "J", "J", "A", "S", "O", "N"];
  return (
    <div className="flex h-20 items-end gap-2">
      {bars.map((h, n) => (
        <div key={n} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span
            className={cn(
              "w-full origin-bottom rounded-t-md",
              n === best ? "bg-accent-400" : "bg-brand-300",
              animate && "animate-grow-y",
            )}
            style={{ height: `${h}%`, animationDelay: `${n * 0.06}s` }}
          />
          <span className="text-[10px] text-ink-400">{months[n]}</span>
        </div>
      ))}
    </div>
  );
}
