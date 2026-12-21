"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Interactive demos below the fold are mounted only when they come within
 * 800px of the viewport. Their code loads on demand, so the first load stays
 * light. The placeholder reserves roughly the demo's height (no layout shift).
 */
const demos = {
  timeline: dynamic(() => import("@/components/signature/bahi-khata-timeline").then((m) => m.BahiKhataTimeline)),
  chat: dynamic(() => import("@/components/signature/deltaiq-chat").then((m) => m.DeltaIQChat)),
  ledger: dynamic(() => import("@/components/signature/ledger-posting").then((m) => m.LedgerPosting)),
  keyboard: dynamic(() => import("@/components/signature/keyboard-playground").then((m) => m.KeyboardPlayground)),
  gstr2b: dynamic(() => import("@/components/signature/gstr2b-match").then((m) => m.Gstr2bMatch)),
  approvals: dynamic(() => import("@/components/signature/approval-relay").then((m) => m.ApprovalRelay)),
  bridge: dynamic(() => import("@/components/signature/profit-bridge").then((m) => m.ProfitBridge)),
  orbit: dynamic(() => import("@/components/signature/ecosystem-orbit").then((m) => m.EcosystemOrbit)),
  featureOrbit: dynamic(() => import("@/components/signature/feature-orbit").then((m) => m.FeatureOrbit)),
  askLibrary: dynamic(() => import("@/components/signature/ask-library").then((m) => m.AskLibrary)),
  planFinder: dynamic(() => import("@/components/signature/plan-finder").then((m) => m.PlanFinder)),
  calculator: dynamic(() => import("@/components/signature/time-calculator").then((m) => m.TimeCalculator)),
  tourFilm: dynamic(() => import("@/components/film/tour-film").then((m) => m.TourFilm)),
  productFilm: dynamic(() => import("@/components/film/product-film").then((m) => m.ProductFilm)),
  brandFilm: dynamic(() => import("@/components/film/brand-film").then((m) => m.BrandFilm)),
  industryFilm: dynamic(() => import("@/components/film/industry-film").then((m) => m.IndustryFilm)),
};

export type DemoName = keyof typeof demos;

export function LazyDemo({
  name,
  placeholder,
  props,
}: {
  name: DemoName;
  /** Tailwind min-height classes for the reserved space, e.g. "min-h-[780px] lg:min-h-[440px]". */
  placeholder: string;
  props?: Record<string, unknown>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const t = setTimeout(() => setShow(true), 0);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Demo = demos[name] as React.ComponentType<Record<string, unknown>>;
  return (
    <div ref={ref} data-demo={name} className={cn(!show && placeholder)}>
      {show ? <Demo {...props} /> : null}
    </div>
  );
}
