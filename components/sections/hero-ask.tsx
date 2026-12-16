"use client";

import { ArrowUp, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useDeltaIQ } from "@/components/layout/deltaiq-launcher";

const EXAMPLES = [
  "Which customers should we follow up for payment?",
  "Compare August and September sales",
  "Is mahine GST kitna bharna hai?",
  "How much does Aarav Infra owe?",
  "Aaje bank ma ketla paisa chhe?",
  "Which month had the best profit?",
];

/** The hero's ask bar: type a question and GroNiq AI answers it from the dummy books. */
export function HeroAsk({ align = "center" }: { align?: "center" | "left" }) {
  const { open } = useDeltaIQ();
  const [value, setValue] = useState("");
  const [ex, setEx] = useState(0);
  const [chars, setChars] = useState(0);
  const [focused, setFocused] = useState(false);

  // Type the example questions into the placeholder, one after another.
  useEffect(() => {
    if (focused || value) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const text = EXAMPLES[ex];
    const t = setTimeout(
      () => {
        if (reduce) {
          setChars(text.length);
          return;
        }
        if (chars < text.length) setChars((c) => c + 1);
        else {
          setChars(0);
          setEx((i) => (i + 1) % EXAMPLES.length);
        }
      },
      chars < text.length ? 38 : 2200,
    );
    return () => clearTimeout(t);
  }, [chars, ex, focused, value]);

  const ask = (q: string) => {
    const text = q.trim();
    if (text) open(text);
  };

  return (
    <div className={align === "left" ? "w-full max-w-xl" : "mx-auto w-full max-w-2xl"}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(value || EXAMPLES[ex]);
        }}
        className="relative flex items-center gap-2 rounded-2xl border border-white/15 bg-white p-2 pl-4 shadow-[0_20px_60px_-15px_rgb(24_168_168/0.55)] ring-4 ring-brand-400/15"
      >
        <Sparkles className="size-5 shrink-0 text-accent-500" aria-hidden />
        <label htmlFor="hero-ask" className="sr-only">
          Ask GroNiq AI about the demo company&apos;s books
        </label>
        <input
          id="hero-ask"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={300}
          autoComplete="off"
          placeholder={focused ? "Ask about sales, dues, GST, bank, profit…" : EXAMPLES[ex].slice(0, chars)}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-ink-900 outline-none placeholder:text-ink-500 sm:text-lg"
        />
        <button
          type="submit"
          aria-label="Ask GroNiq AI"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-accent-400 px-4 text-sm font-semibold text-night-950 transition hover:bg-accent-300"
        >
          <span className="hidden sm:inline">Ask GroNiq AI</span>
          <ArrowUp className="size-4" aria-hidden />
        </button>
      </form>
      <p className={`mt-3 text-xs text-brand-100/70 ${align === "left" ? "text-left" : "text-center"}`}>
        Try it now. Answers are calculated from the books of a demo company with dummy data. English, Hindi or Gujarati.
      </p>
    </div>
  );
}
