"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { Sparkles } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AssistantPanel } from "@/components/layout/assistant-panel";
import { cn } from "@/lib/cn";

const Ctx = createContext<{ open: (question?: string) => void; isOpen: boolean }>({ open: () => {}, isOpen: false });

// Animation features load after first paint; components use the light `m` API.
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function useDeltaIQ() {
  return useContext(Ctx);
}

/**
 * The GroNiq AI assistant on every page: the floating button or Alt+K opens a
 * panel docked on the right, like a browser's AI side panel. The page is not
 * covered or blurred; on large screens it makes room for the panel.
 */
export function DeltaIQProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  // A question to ask as soon as the panel opens (hero ask bar, feature orbit, sample demo).
  const [question, setQuestion] = useState<{ text: string; n: number } | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((q?: string) => {
    if (!document.querySelector("[aria-label='GroNiq AI assistant']")?.contains(document.activeElement)) {
      returnFocus.current = document.activeElement as HTMLElement | null;
    }
    if (typeof q === "string" && q.trim()) setQuestion({ text: q, n: Date.now() });
    setEverOpened(true);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.({ preventScroll: true });
  }, []);

  // Mount the (closed) panel once the page is idle, so the first open slides in smoothly.
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setEverOpened(true));
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setEverOpened(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Make room for the panel on large screens (see globals.css: html[data-assistant]).
  useEffect(() => {
    const html = document.documentElement;
    if (isOpen) html.setAttribute("data-assistant", "open");
    else html.removeAttribute("data-assistant");
    return () => html.removeAttribute("data-assistant");
  }, [isOpen]);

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

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Ctx.Provider value={{ open, isOpen }}>
          {children}

          <button
            type="button"
            onClick={() => open()}
            className={cn(
              // Tablets and up. Phones get this button in the bottom action bar (mobile-action-bar.tsx).
              "fixed bottom-5 left-5 z-40 hidden size-13 items-center justify-center gap-2 rounded-full bg-accent-400 text-sm font-semibold text-night-950 shadow-[0_12px_32px_-10px_rgb(242_154_18/0.8)] transition hover:bg-accent-300 sm:inline-flex sm:size-auto sm:py-2.5 sm:pr-3 sm:pl-4",
              isOpen && "pointer-events-none opacity-0",
            )}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-label="Open the GroNiq AI assistant"
            tabIndex={isOpen ? -1 : 0}
          >
            <Sparkles className="size-5 sm:size-4" aria-hidden />
            <span className="hidden sm:inline">Ask GroNiq AI</span>
            <span className="hidden rounded-md bg-night-950/10 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              Alt+K
            </span>
          </button>

          {everOpened && <AssistantPanel open={isOpen} onClose={close} question={question} />}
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
