"use client";

import { m, AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";

const Ctx = createContext<{ open: (question?: string) => void }>({ open: () => {} });

// Animation features load after first paint; components use the light `m` API.
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function useDeltaIQ() {
  return useContext(Ctx);
}

/**
 * Mirrors the product: Alt+K (or the floating pill) opens GroNiq AI on any page.
 */
export function DeltaIQProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  // A question to ask as soon as the drawer opens (from the hero's ask bar).
  const [question, setQuestion] = useState<{ text: string; n: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((q?: string) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuestion(typeof q === "string" && q.trim() ? { text: q, n: Date.now() } : null);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyK") {
        e.preventDefault();
        if (isOpen) close();
        else open();
      } else if (e.key === "Escape" && isOpen) {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, open, close]);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Ctx.Provider value={{ open }}>
          {children}

          <button
            type="button"
            onClick={() => open()}
            className="fixed bottom-5 left-5 z-40 inline-flex size-13 items-center justify-center gap-2 rounded-full bg-accent-400 text-sm font-semibold text-night-950 shadow-[0_12px_32px_-10px_rgb(242_154_18/0.8)] transition hover:bg-accent-300 sm:size-auto sm:py-2.5 sm:pr-3 sm:pl-4"
            aria-haspopup="dialog"
            aria-label="Ask GroNiq AI"
          >
            <Sparkles className="size-5 sm:size-4" aria-hidden />
            <span className="hidden sm:inline">Ask GroNiq AI</span>
            <span className="hidden rounded-md bg-night-950/10 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              Alt+K
            </span>
          </button>

          <AnimatePresence>
            {isOpen && (
              <>
                <m.div
                  key="scrim"
                  className="fixed inset-0 z-50 bg-night-950/40 backdrop-blur-[2px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={close}
                  aria-hidden
                />
                <m.div
                  key="panel"
                  role="dialog"
                  aria-modal="true"
                  aria-label="GroNiq AI demo"
                  className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 380, damping: 38 }}
                >
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <p className="text-sm font-semibold text-ink-900">
                      GroNiq AI demo <span className="font-normal text-ink-500">· press Esc to close</span>
                    </p>
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={close}
                      className="grid size-8 place-items-center rounded-full text-ink-600 hover:bg-surface"
                      aria-label="Close GroNiq AI"
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto p-3">
                    <DeltaIQChat
                      key={question?.n ?? "panel"}
                      variant="panel"
                      autoAsk={question?.text}
                      className="h-full shadow-none"
                    />
                  </div>
                  <div className="border-t border-line p-4">
                    <Link
                      href="/demo"
                      onClick={close}
                      className="flex items-center justify-center rounded-full bg-linear-to-r from-brand-600 to-brand-500 py-2.5 text-sm font-semibold text-white"
                    >
                      See GroNiq AI on your own numbers
                    </Link>
                  </div>
                </m.div>
              </>
            )}
          </AnimatePresence>
        </Ctx.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

export function OpenDeltaIQButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { open } = useDeltaIQ();
  return (
    <button type="button" onClick={() => open()} className={className}>
      {children}
    </button>
  );
}
