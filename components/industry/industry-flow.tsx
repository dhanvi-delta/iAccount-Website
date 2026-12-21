"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type FlowStep = { label: string; title: string; text: string };

const STEP_MS = 3400;

/**
 * "Your industry, as a flow": the hero of every industry page. It shows how work moves in that
 * industry, first step to the books, as a line with numbered stops and a glowing dot that travels
 * along it. The steps come from `content/industries.ts` (`flow`), so each industry looks different
 * but every page uses this one layout.
 *
 * - Desktop: stops sit on a horizontal line; the active step's explanation is a card underneath.
 * - Phones: the stops become a vertical list and the active step opens in place (tap to change).
 * - It advances by itself while it is on screen and the visitor has not touched it, and stops for
 *   good once they tap a step. A Pause/Play button covers everyone else. Under "reduce motion" it
 *   never advances by itself.
 */
export function IndustryFlow({ steps, industry }: { steps: FlowStep[]; industry: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const last = steps.length - 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const t = setTimeout(sync, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !onScreen || reduced) return;
    const id = setInterval(() => setActive((a) => (a >= last ? 0 : a + 1)), STEP_MS);
    return () => clearInterval(id);
  }, [playing, onScreen, reduced, last]);

  const pick = (i: number) => {
    setActive(i);
    setPlaying(false);
  };
  const step = steps[active];
  // How far along the line the glowing dot is: 0 at the first stop, 1 at the last.
  const pct = last > 0 ? (active / last) * 100 : 0;
  const canPlay = !reduced;

  return (
    <div ref={root} className="relative">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-100/60 uppercase">
          How work moves in {industry}
        </p>
        {canPlay && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the animation" : "Play the animation"}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-brand-100/80 hover:bg-white/10"
          >
            {playing ? <Pause className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>

      <div className="relative mt-6 md:mt-8">
        {/* Desktop: the line behind the stops, and the part already travelled */}
        <div aria-hidden className="absolute inset-x-0 top-[1.65rem] hidden md:block">
          <div
            className="mx-[calc(50%/var(--n))] h-0.75 rounded-full bg-white/12"
            style={{ "--n": steps.length } as React.CSSProperties}
          >
            <div
              className="relative h-full rounded-full bg-linear-to-r from-brand-400 to-sun-400 transition-[width] duration-700 ease-out"
              style={{ width: `${pct}%` }}
            >
              <span className="absolute top-1/2 right-0 size-4 -translate-y-1/2 translate-x-1/2 rounded-full bg-sun-300 shadow-[0_0_0_6px_rgb(248_176_48/0.2),0_0_24px_6px_rgb(248_176_48/0.55)]" />
            </div>
          </div>
        </div>

        <ol className="relative flex flex-col gap-1 md:flex-row md:gap-0">
          {steps.map((s, i) => {
            const isActive = i === active;
            const done = i < active;
            return (
              <li key={s.label} className="relative md:flex-1">
                {/* Phones: the vertical line joining the stops */}
                {i < last && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-12 bottom-[-0.25rem] left-[1.65rem] w-0.5 -translate-x-1/2 md:hidden",
                      done ? "bg-brand-400" : "bg-white/12",
                    )}
                  />
                )}
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-current={isActive ? "step" : undefined}
                  aria-expanded={isActive}
                  className="group flex w-full items-start gap-4 rounded-2xl p-1 text-left md:flex-col md:items-center md:gap-3 md:text-center"
                >
                  <span
                    className={cn(
                      "relative z-10 grid size-13 shrink-0 place-items-center rounded-2xl border-2 text-base font-bold transition-all duration-500",
                      isActive
                        ? "scale-110 border-sun-400 bg-sun-400 text-night-950 shadow-[0_10px_30px_-6px_rgb(248_176_48/0.6)]"
                        : done
                          ? "border-brand-400 bg-brand-600 text-white"
                          : "border-white/20 bg-night-900 text-brand-100/70 group-hover:border-white/40",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 pt-2.5 md:pt-0">
                    <span
                      className={cn(
                        "block text-sm font-semibold transition-colors md:text-[15px]",
                        isActive ? "text-white" : "text-brand-100/70 group-hover:text-white",
                      )}
                    >
                      {s.label}
                    </span>
                    {/* Phones: the active step opens in place */}
                    {isActive && (
                      <span
                        key={active}
                        className="mt-2 block animate-rise-in text-sm leading-relaxed text-brand-100/85 md:hidden"
                      >
                        <strong className="block text-sun-300">{s.title}</strong>
                        {s.text}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop: the active step's explanation */}
      <div
        key={active}
        aria-live="off"
        className="mx-auto mt-8 hidden max-w-2xl animate-rise-in rounded-2xl border border-white/12 bg-white/6 px-6 py-5 text-center backdrop-blur md:block"
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-sun-300 uppercase">
          Step {active + 1} of {steps.length}
        </p>
        <p className="mt-1 text-xl font-semibold text-white">{step.title}</p>
        <p className="mt-1.5 text-brand-100/85">{step.text}</p>
      </div>
    </div>
  );
}
