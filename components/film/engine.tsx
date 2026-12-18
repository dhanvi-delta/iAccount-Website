"use client";

import { Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { cn } from "@/lib/cn";

/**
 * A tiny motion-graphics engine. Each scene draws itself from its progress
 * p (0 → 1), so any moment of a film can be shown exactly: that is what makes
 * scrubbing, chapters and rendering the films to MP4 possible.
 * The stage is designed at 1280 × 720 and scaled to fit, like a video.
 */

export const STAGE_W = 1280;
export const STAGE_H = 720;

export type Scene = {
  id: string;
  /** Chapter name shown on the progress bar. */
  chapter: string;
  /** One-line caption shown on the stage. Empty for title cards. */
  caption?: string;
  duration: number;
  render: (p: number) => React.ReactNode;
};

type RenderHandle = { duration: number; seek: (ms: number) => void };
declare global {
  interface Window {
    __films?: Record<string, RenderHandle>;
  }
}

const fmtTime = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function Film({
  id,
  title,
  scenes,
  className,
  autoPlay = true,
  dark = true,
  bare = false,
  badge = true,
  poster,
}: {
  id: string;
  title: string;
  scenes: Scene[];
  className?: string;
  autoPlay?: boolean;
  dark?: boolean;
  /** No controls and no click-to-pause: a silent looping picture, for the home hero. */
  bare?: boolean;
  /** The "Sample data" badge. Turn off for films that show no figures. */
  badge?: boolean;
  /** Reduced motion rests on this frame (ms) instead of the end of the first chapter. */
  poster?: number;
}) {
  const total = useMemo(() => scenes.reduce((s, x) => s + x.duration, 0), [scenes]);
  const starts = useMemo(() => scenes.map((_, i) => scenes.slice(0, i).reduce((s, x) => s + x.duration, 0)), [scenes]);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [scale, setScale] = useState(0);
  const [render, setRender] = useState(false);
  const [reduce, setReduce] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const tRef = useRef(0);
  const inView = useRef(false);

  // Scale the 1280 × 720 stage to the box.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / STAGE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Render mode (?render=1&film=<id>) for exporting MP4s, and reduced motion.
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const isRender = qs.get("render") === "1" && qs.get("film") === id;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    const t0 = setTimeout(() => {
      setRender(isRender);
      sync();
    }, 0);
    mq.addEventListener("change", sync);
    if (isRender) {
      window.__films = window.__films ?? {};
      window.__films[id] = {
        duration: total,
        seek: (ms: number) => flushSync(() => setT(Math.max(0, Math.min(total - 1, ms)))),
      };
    }
    return () => {
      clearTimeout(t0);
      mq.removeEventListener("change", sync);
    };
  }, [id, total]);

  // Reduced motion: rest on a frame where each chapter is complete.
  useEffect(() => {
    if (!reduce || render) return;
    const rest = poster ?? (starts[1] ? starts[1] + scenes[1].duration * 0.96 : 0);
    const t0 = setTimeout(() => setT(rest), 0);
    return () => clearTimeout(t0);
  }, [reduce, render, starts, scenes, poster]);

  // Play when in view (unless paused by the visitor or reduced motion).
  useEffect(() => {
    const el = boxRef.current;
    if (!el || render) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        setPlaying(e.isIntersecting && autoPlay && !userPaused && !reduce);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoPlay, userPaused, reduce, render]);

  // The clock (about 30 frames a second).
  useEffect(() => {
    tRef.current = t;
  }, [t]);
  useEffect(() => {
    if (!playing || render) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      acc += dt;
      if (acc >= 33) {
        const next = tRef.current + acc;
        acc = 0;
        setT(next >= total ? 0 : next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, render, total]);

  const toggle = useCallback(() => {
    if (playing) {
      setPlaying(false);
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setPlaying(true);
    }
  }, [playing]);

  const seek = (ms: number) => {
    setT(ms);
    if (!playing && !reduce) {
      setUserPaused(false);
      setPlaying(true);
    }
  };

  const fullscreen = () => {
    const el = boxRef.current?.parentElement;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  let i = 0;
  while (i < scenes.length - 1 && t >= starts[i + 1]) i++;
  const scene = scenes[i];
  const p = Math.min(1, Math.max(0, (t - starts[i]) / scene.duration));

  if (render) {
    // Portalled: sections use content-visibility, which would trap a fixed overlay.
    return createPortal(
      <div className="fixed inset-0 z-[9999] bg-black">
        <div
          className="film-stage"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `scale(${window.innerWidth / STAGE_W})`,
            transformOrigin: "0 0",
          }}
        >
          <Stage scene={scene} p={p} index={i} count={scenes.length} dark={dark} badge={badge} />
        </div>
      </div>,
      document.body,
    );
  }

  return (
    <figure
      className={cn(
        "group/film relative overflow-hidden rounded-[1.25rem] bg-night-950 shadow-[0_40px_120px_-40px_rgb(4_34_43/0.7)] ring-1 ring-white/10 [&:fullscreen]:flex [&:fullscreen]:items-center [&:fullscreen]:rounded-none",
        className,
      )}
      aria-label={title}
    >
      <div ref={boxRef} className="relative aspect-video w-full overflow-hidden">
        <div
          aria-hidden
          className="film-stage absolute top-0 left-0 transition-opacity duration-300"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `scale(${scale || 0.0001})`,
            transformOrigin: "0 0",
            opacity: scale ? 1 : 0,
          }}
        >
          <Stage scene={scene} p={p} index={i} count={scenes.length} dark={dark} badge={badge} />
        </div>
        {!bare && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 z-10 cursor-pointer"
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          />
        )}
        {!bare && !playing && (
          <span className="pointer-events-none absolute top-1/2 left-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-700 shadow-xl sm:size-20">
            {t >= total - 50 ? (
              <RotateCcw className="size-7" aria-hidden />
            ) : (
              <Play className="ml-1 size-7 fill-current" aria-hidden />
            )}
          </span>
        )}
      </div>

      {/* Controls */}
      {!bare && (
        <figcaption className="relative z-20 flex items-center gap-3 bg-night-950 px-3 py-2.5 text-white sm:px-4">
          <button
            type="button"
            onClick={toggle}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <Pause className="size-4 fill-current" aria-hidden />
            ) : (
              <Play className="ml-0.5 size-4 fill-current" aria-hidden />
            )}
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-1" role="group" aria-label="Chapters">
            {scenes.map((s, k) => {
              const fill = k < i ? 1 : k === i ? p : 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => seek(starts[k] + 1)}
                  className="group/ch relative h-6 min-w-6 cursor-pointer"
                  style={{ flex: s.duration }}
                  aria-label={`Chapter ${k + 1}: ${s.chapter}`}
                  aria-current={k === i ? "step" : undefined}
                >
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-all group-hover/ch:h-1.5">
                    <span className="block h-full rounded-full bg-sun-400" style={{ width: `${fill * 100}%` }} />
                  </span>
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 hidden -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-ink-900 group-hover/ch:block">
                    {s.chapter}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="hidden shrink-0 text-xs font-medium text-white/80 sm:inline">{scene.chapter}</span>
          <span className="tabular shrink-0 font-mono text-[11px] text-white/60">
            {fmtTime(t)} / {fmtTime(total)}
          </span>
          <button
            type="button"
            onClick={fullscreen}
            className="hidden size-8 shrink-0 place-items-center rounded-full hover:bg-white/10 sm:grid"
            aria-label="Full screen"
          >
            <Maximize2 className="size-4" aria-hidden />
          </button>
        </figcaption>
      )}
    </figure>
  );
}

/** The 1280 × 720 stage: backdrop, the scene, the caption and the dummy-data badge. */
function Stage({
  scene,
  p,
  index,
  count,
  dark,
  badge,
}: {
  scene: Scene;
  p: number;
  index: number;
  count: number;
  dark: boolean;
  badge: boolean;
}) {
  const fadeIn = Math.min(1, (p * scene.duration) / 350);
  const fadeOut = Math.min(1, ((1 - p) * scene.duration) / 350);
  const capIn = Math.min(1, Math.max(0, (p * scene.duration - 300) / 400));
  return (
    <div className={cn("relative h-full w-full overflow-hidden font-sans", dark ? "bg-night-950" : "bg-surface")}>
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? "radial-gradient(60% 70% at 15% 10%, rgb(24 168 168 / 0.28), transparent 60%), radial-gradient(50% 60% at 90% 90%, rgb(248 176 48 / 0.22), transparent 60%), linear-gradient(160deg, #062e36, #04222b)"
            : "radial-gradient(60% 70% at 15% 10%, rgb(61 186 184 / 0.25), transparent 60%), radial-gradient(50% 60% at 90% 90%, rgb(248 176 48 / 0.18), transparent 60%), #f4faf9",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div className="absolute inset-0" style={{ opacity: Math.min(fadeIn, fadeOut) }}>
        {scene.render(p)}
      </div>
      {scene.caption && (
        <div
          className="absolute bottom-6 left-8 flex max-w-[860px] items-center gap-3 rounded-2xl bg-night-950/85 px-4 py-2.5 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur"
          style={{ opacity: capIn * fadeOut, transform: `translateY(${(1 - capIn) * 12}px)` }}
        >
          <span className="rounded-full bg-sun-400 px-2.5 py-0.5 text-[13px] font-bold text-night-950">
            {index}/{count - 2}
          </span>
          <span className="text-[17px] font-semibold">{scene.chapter}</span>
          <span className="text-[16px] text-white/80">{scene.caption}</span>
        </div>
      )}
      {badge && (
        <span className="absolute top-5 right-6 rounded-full bg-amber-100 px-3 py-1 text-[12px] font-bold tracking-wide text-amber-800 uppercase">
          Sample data
        </span>
      )}
    </div>
  );
}
