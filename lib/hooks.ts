"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/reduced-motion";

/** Steps through 0..count-1 while the element is in view. */
export function useAutoStep(count: number, ms: number, opts: { loopPause?: number; enabled?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const enabled = (opts.enabled ?? true) && !reduce && !paused && inView;

  useEffect(() => {
    if (!enabled) return;
    const last = step === count - 1;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), last ? (opts.loopPause ?? ms * 1.6) : ms);
    return () => clearTimeout(t);
  }, [enabled, step, count, ms, opts.loopPause]);

  return { ref, step, setStep, paused, setPaused, inView, reduce: !!reduce };
}
