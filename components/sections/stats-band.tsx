"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/reduced-motion";

export function StatsBand({ night }: { night?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
      {site.stats.map((s) => (
        <div key={s.label} className={night ? "border-l border-white/15 pl-4" : "border-l-2 border-brand-200 pl-4"}>
          <dt className={night ? "text-xs text-brand-100/70" : "text-[13px] text-ink-500"}>{s.label}</dt>
          <dd
            className={
              night ? "tabular mt-1 text-3xl font-bold text-white" : "tabular mt-1 text-3xl font-bold text-ink-900"
            }
          >
            <CountUp to={s.value} />
            <span className={night ? "text-mint-400" : "text-brand-600"}>{s.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{new Intl.NumberFormat("en-IN").format(val)}</span>;
}
