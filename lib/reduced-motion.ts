"use client";

import { useSyncExternalStore } from "react";

/**
 * Hydration-safe "prefers reduced motion".
 *
 * The server cannot know the visitor's setting, so it always renders the
 * animated version. Reading the setting straight away (as motion's
 * useReducedMotion does) makes the first browser render differ from the
 * server HTML when reduced motion is on, which React reports as a hydration
 * mismatch. This hook returns false while hydrating, then the real setting,
 * and follows changes to it.
 */
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
