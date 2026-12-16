"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * "Intelligence mode": a night-teal panel that grows to full width as it
 * scrolls in, like the AI switching on.
 */
export function IntelligencePanel({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const inset = useTransform(scrollYProgress, [0, 1], ["2.5%", "0%"]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <section id={id} ref={ref} className="relative">
      <m.div
        style={reduce ? undefined : { marginLeft: inset, marginRight: inset, borderRadius: radius }}
        className={cn("dot-grid relative overflow-hidden bg-night-900 text-white", className)}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/4 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.28),transparent)]" />
          <div className="absolute right-0 bottom-0 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(251_193_77/0.2),transparent)]" />
        </div>
        <div className="relative">{children}</div>
      </m.div>
    </section>
  );
}
