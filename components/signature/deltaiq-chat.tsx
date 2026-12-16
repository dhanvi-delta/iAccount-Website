"use client";

import { m, AnimatePresence, useInView } from "motion/react";
import { ArrowUp, ArrowUpRight, Calculator, Check, Copy, CornerDownRight, Mic, Sparkles } from "lucide-react";
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { allConversations as conversations, sampleCompany, type IQAnswer } from "@/content/deltaiq";
import { resolveAnswer } from "@/lib/deltaiq/client";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

// "asking" waits for a typed question's answer; unlike "reading" it never moves on by itself.
type Phase = "idle" | "typing" | "reading" | "asking" | "answer";

const TYPE_MS = 32;
const READ_MS = 1200;
const HOLD_MS = 6500;
const WELCOME_MS = 1200;

export type DeltaIQHandle = {
  /** Play a scripted conversation by id, typing the question first. */
  ask: (id: string) => void;
};

/**
 * A faithful copy of the GroNiq AI panel in GroNiq. Library questions play
 * scripted answers; typed questions are answered by lib/deltaiq from the dummy books.
 * variant "hero" autoplays; "panel" (drawer) and "page" wait for the visitor.
 */
export function DeltaIQChat({
  variant = "hero",
  className,
  initialId,
  autoAsk,
  ref,
}: {
  variant?: "hero" | "panel" | "page";
  className?: string;
  initialId?: string;
  /** A question to answer as soon as the chat mounts. */
  autoAsk?: string;
  ref?: React.Ref<DeltaIQHandle>;
}) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const [autoplay, setAutoplay] = useState(variant === "hero");
  const [active, setActive] = useState<IQAnswer>(conversations.find((c) => c.id === initialId) ?? conversations[0]);
  const [asked, setAsked] = useState<string>(active.question);
  const [phase, setPhase] = useState<Phase>(variant === "hero" ? "idle" : "answer");
  const [typed, setTyped] = useState(0);
  const [draft, setDraft] = useState("");
  const [voiceNote, setVoiceNote] = useState(false);
  // The last answer stays on screen, dimmed, while the next question is typed.
  const [prev, setPrev] = useState<{ c: IQAnswer; asked: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Ignore a slow answer if the visitor has already asked something else.
  const askSeq = useRef(0);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  const play = useCallback(
    (c: IQAnswer, question = c.question, animateTyping = true, from: { c: IQAnswer; asked: string } | null = null) => {
      clear();
      askSeq.current++; // a typed question still waiting must not overwrite this one
      setPrev(from);
      setActive(c);
      setAsked(question);
      if (reduce) {
        setPhase("answer");
        return;
      }
      if (animateTyping) {
        setTyped(0);
        setPhase("typing");
      } else {
        setPhase("reading");
      }
    },
    [reduce],
  );

  // Start autoplay when the hero comes into view.
  useEffect(() => {
    if (variant === "hero" && autoplay && inView && phase === "idle") {
      // play() shows the answer straight away when reduced motion is on.
      const t = setTimeout(() => play(active), WELCOME_MS);
      return () => clearTimeout(t);
    }
  }, [variant, autoplay, inView, phase, play, active]);

  // Typing → reading → answer.
  useEffect(() => {
    if (phase !== "typing") return;
    if (typed < asked.length) {
      timer.current = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    } else {
      timer.current = setTimeout(() => setPhase("reading"), 350);
    }
    return clear;
  }, [phase, typed, asked]);

  // Reading → answer.
  useEffect(() => {
    if (phase !== "reading") return;
    const t = setTimeout(() => setPhase("answer"), READ_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Autoplay to the next question.
  useEffect(() => {
    if (!(variant === "hero" && autoplay && phase === "answer" && inView && !reduce)) return;
    const t = setTimeout(() => {
      const i = conversations.findIndex((c) => c.id === active.id);
      play(conversations[(i + 1) % conversations.length], undefined, true, { c: active, asked });
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [variant, autoplay, phase, inView, active, asked, play, reduce]);

  useEffect(() => clear, []);

  const stopAutoplay = () => setAutoplay(false);

  const choose = (c: IQAnswer, typing = variant === "hero") => {
    stopAutoplay();
    play(c, c.question, typing, phase === "answer" ? { c: active, asked } : null);
  };

  useImperativeHandle(ref, () => ({
    ask: (id: string) => {
      const c = conversations.find((x) => x.id === id);
      if (c) choose(c, true);
    },
  }));

  /** Answer any typed question: worked out from the dummy books, never guessed. */
  const askText = async (raw: string) => {
    const text = raw.trim().slice(0, 300);
    if (!text) return;
    stopAutoplay();
    setDraft("");
    clear();
    const seq = ++askSeq.current;
    const from = phase === "answer" ? { c: active, asked } : null;
    setPrev(from);
    setAsked(text);
    setActive({ ...active, id: "pending", reading: "Reading your books", translation: undefined });
    setPhase("asking");
    const started = Date.now();
    const answer = await resolveAnswer(text);
    if (seq !== askSeq.current) return;
    setActive(answer);
    const wait = reduce ? 0 : Math.max(0, READ_MS - (Date.now() - started));
    timer.current = setTimeout(() => setPhase("answer"), wait);
  };

  // Answer a question handed over by the hero's ask bar.
  useEffect(() => {
    if (!autoAsk) return;
    const t = setTimeout(() => void askText(autoAsk), 150);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, [autoAsk]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void askText(draft);
  };

  const inputValue = phase === "typing" ? asked.slice(0, typed) : draft;
  const showBubble = phase === "reading" || phase === "asking" || phase === "answer";
  const compact = variant === "panel";

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border bg-white text-left shadow-[0_30px_80px_-30px_rgb(4_34_43/0.45)]",
        variant === "page" ? "border-white/10" : "border-line",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-line bg-linear-to-r from-white to-brand-50/60 px-4 py-3">
        <span className="grid size-9 place-items-center rounded-xl bg-accent-600 text-white shadow-sm">
          <Sparkles className="size-4.5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink-900">
            GroNiq AI <span className="font-normal text-ink-500">· your accounts assistant</span>
          </p>
          <p className="truncate text-[11px] text-ink-500">{sampleCompany} · Dummy data</p>
        </div>
        <span className="hidden items-center gap-1 rounded-md border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-ink-500 sm:inline-flex">
          Alt+K
        </span>
      </div>

      {/* Conversation */}
      <div
        className={cn(
          "relative flex-1 overflow-hidden px-4 py-4",
          compact ? "min-h-0" : "min-h-[23rem] sm:min-h-[25rem]",
        )}
        aria-live="polite"
      >
        {phase === "idle" && <Welcome />}
        {phase === "typing" && prev && (
          <div className="space-y-3 opacity-40" aria-hidden>
            <UserBubble text={prev.asked} answer={prev.c} />
            <AnswerCard answer={prev.c} reduce />
          </div>
        )}
        <AnimatePresence mode="wait">
          {showBubble && (
            <m.div
              key={asked}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <UserBubble text={asked} answer={active} />
              {(phase === "reading" || phase === "asking") && <Reading label={active.reading} />}
              {phase === "answer" && (
                <AnswerCard
                  answer={active}
                  reduce={!!reduce}
                  onAsk={compact || variant === "page" || !autoplay ? askText : undefined}
                />
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* Suggestions */}
      <div className="border-t border-line bg-surface/70 px-3 pt-2.5">
        <p className="px-1 text-[10px] font-semibold tracking-[0.14em] text-ink-500 uppercase">Try asking</p>
        <div className="no-scrollbar -mx-3 mt-1.5 flex gap-2 overflow-x-auto px-3 pb-2.5">
          {conversations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => choose(c)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active.id === c.id && phase !== "idle"
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-line bg-white text-ink-700 hover:border-brand-300",
              )}
            >
              {c.question.length > 38 ? c.category : c.question}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={submit} className="border-t border-line bg-white px-3 py-3">
        <div className="flex items-center gap-2 rounded-2xl border border-brand-200 bg-white px-3 py-1.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
          <label htmlFor={`iq-input-${variant}`} className="sr-only">
            Ask GroNiq AI a question
          </label>
          <input
            id={`iq-input-${variant}`}
            value={inputValue}
            onChange={(e) => setDraft(e.target.value)}
            onFocus={() => {
              stopAutoplay();
              if (phase === "typing") {
                clear();
                setPhase("reading");
              }
            }}
            readOnly={phase === "typing"}
            placeholder="Ask anything about the books: sales in August, Aarav's dues, GST…"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-ink-900 outline-none placeholder:text-ink-500"
            autoComplete="off"
          />
          {phase === "typing" && <span aria-hidden className="-ml-2 h-4 w-px animate-blink bg-brand-600" />}
          <button
            type="button"
            onClick={() => setVoiceNote((v) => !v)}
            className="relative grid size-8 place-items-center rounded-full text-brand-700 hover:bg-brand-50"
            aria-label="Voice input"
            aria-expanded={voiceNote}
          >
            <span aria-hidden className="absolute inset-1 animate-pulse-ring rounded-full bg-brand-300/50" />
            <Mic className="relative size-4" aria-hidden />
          </button>
          <button
            type="submit"
            className="grid size-8 place-items-center rounded-full bg-accent-600 text-white transition hover:bg-accent-700"
            aria-label="Ask"
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>
        {voiceNote && (
          <p className="mt-2 px-1 text-[11px] text-brand-700">
            In GroNiq you can ask by voice. This website demo takes typed questions.
          </p>
        )}
        <p className="mt-2 px-1 text-[10.5px] leading-snug text-ink-500">
          Reads only · within your rights · every answer links to its report
        </p>
      </form>
    </div>
  );
}

function UserBubble({ text, answer }: { text: string; answer: IQAnswer }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-600 px-3.5 py-2 text-sm text-white">
        {text}
        {answer.translation && text === answer.question && (
          <span className="mt-0.5 block text-[11px] text-brand-100/80">{answer.translation}</span>
        )}
      </div>
    </div>
  );
}

function Welcome() {
  return (
    <div className="flex h-full flex-col items-center justify-center py-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-accent-600 text-white">
        <Sparkles className="size-5" aria-hidden />
      </span>
      <p className="mt-4 text-base font-semibold text-ink-900">
        Namaste! I&apos;m GroNiq AI. What would you like to know?
      </p>
      <p className="mt-1.5 max-w-xs text-xs text-ink-500">
        I answer from your GroNiq reports, show where each number comes from, and never change an entry.
      </p>
    </div>
  );
}

function Reading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl rounded-tl-md border border-line bg-surface px-3.5 py-3 text-sm text-ink-600">
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => (
          <m.span
            key={i}
            className="size-1.5 rounded-full bg-accent-600"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </span>
      {label}…
    </div>
  );
}

export function AnswerCard({ answer, reduce, onAsk }: { answer: IQAnswer; reduce: boolean; onAsk?: (q: string) => void }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!answer.table) return;
    const tsv = [answer.table.columns, ...answer.table.rows].map((r) => r.join("\t")).join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  return (
    <div className="rounded-2xl rounded-tl-md border border-line bg-white p-3.5 shadow-sm">
      <p className="text-sm leading-relaxed text-ink-800">{answer.summary}</p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {answer.stats.map((s, i) => (
          <m.div
            key={s.label}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            className="rounded-xl bg-surface px-2.5 py-2"
          >
            <p className="truncate text-[10px] font-medium tracking-wide text-ink-500 uppercase">{s.label}</p>
            <p
              className={cn(
                "tabular mt-0.5 truncate text-[13px] font-semibold",
                s.tone === "warn" ? "text-rose-600" : s.tone === "up" ? "text-brand-700" : "text-ink-900",
              )}
            >
              {s.value}
            </p>
          </m.div>
        ))}
      </div>

      {answer.chart && <MiniBars chart={answer.chart} reduce={reduce} />}

      {answer.table && (
        <div className="mt-3 overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface text-[10px] tracking-wide text-ink-500 uppercase">
              <tr>
                {answer.table.columns.map((c, i) => (
                  <th key={c} className={cn("px-2.5 py-1.5 font-semibold", i > 0 && "text-right")}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {answer.table.rows.map((r, ri) => (
                <m.tr
                  key={r[0]}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 + ri * 0.06 }}
                  className="border-t border-line"
                >
                  {r.map((cell, i) => (
                    <td key={i} className={cn("tabular px-2.5 py-1.5 text-ink-800", i > 0 && "text-right")}>
                      {cell}
                    </td>
                  ))}
                </m.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {answer.note && (
        <p className="mt-2.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-800">{answer.note}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
          <ArrowUpRight className="size-3.5" aria-hidden />
          Open {answer.source.label}
        </span>
        {answer.table && (
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-600 hover:bg-surface"
          >
            {copied ? (
              <Check className="size-3.5 text-brand-600" aria-hidden />
            ) : (
              <Copy className="size-3.5" aria-hidden />
            )}
            {copied ? "Copied" : "Copy table"}
          </button>
        )}
        {answer.via && (
          <span className="inline-flex items-center gap-1 text-[10.5px] text-ink-500">
            <Calculator className="size-3" aria-hidden />
            {answer.via === "ai"
              ? "Understood by AI · figures calculated from the books"
              : "Figures calculated from the books"}
          </span>
        )}
      </div>

      {onAsk && answer.suggestions && answer.suggestions.length > 0 && (
        <div className="mt-3 border-t border-line pt-2.5">
          <p className="text-[10px] font-semibold tracking-[0.14em] text-ink-500 uppercase">Ask next</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {answer.suggestions.slice(0, 3).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onAsk(q)}
                className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-left text-[11px] font-medium text-ink-700 hover:border-brand-300 hover:text-brand-700"
              >
                <CornerDownRight className="size-3 text-brand-500" aria-hidden />
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MiniBars({ chart, reduce }: { chart: NonNullable<IQAnswer["chart"]>; reduce: boolean }) {
  const max = Math.max(...chart.values);
  return (
    <figure className="mt-3 rounded-xl border border-line px-3 pt-3 pb-2">
      <div className="flex h-24 items-end gap-1.5" aria-hidden>
        {chart.values.map((v, i) => (
          <div key={chart.labels[i]} className="flex h-full flex-1 flex-col justify-end">
            <m.div
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              style={{ height: `${(v / max) * 100}%`, transformOrigin: "bottom" }}
              className={cn("rounded-t-md", i === chart.values.indexOf(max) ? "bg-accent-500" : "bg-brand-400/80")}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1.5" aria-hidden>
        {chart.labels.map((l) => (
          <span key={l} className="flex-1 text-center text-[9.5px] text-ink-500">
            {l}
          </span>
        ))}
      </div>
      <figcaption className="mt-1 text-[10px] text-ink-500">
        {chart.caption}
        <span className="sr-only">: {chart.labels.map((l, i) => `${l} ${chart.values[i]}`).join(", ")}</span>
      </figcaption>
    </figure>
  );
}
