/* Helpers and small pieces shared by the films. Everything is a pure function of progress. */
import { cn } from "@/lib/cn";

export const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** Progress of x between a and b, clamped to 0..1. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const easeInOut = (x: number) => {
  const v = clamp(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};
export const backOut = (x: number) => {
  const v = clamp(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
};
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const typed = (text: string, x: number) => text.slice(0, Math.round(text.length * clamp(x)));
const fmt = new Intl.NumberFormat("en-IN");
export const rupees = (n: number) => "₹" + fmt.format(Math.round(n));
export const countRs = (value: number, x: number) => rupees(value * easeOut(x));

/** Fade and rise in as x goes 0 → 1. */
export const rise = (x: number, d = 18): React.CSSProperties => ({
  opacity: clamp(x),
  transform: `translateY(${(1 - easeOut(x)) * d}px)`,
});
/** Pop in with a little overshoot. */
export const pop = (x: number): React.CSSProperties => ({
  opacity: clamp(x * 3),
  transform: `scale(${x <= 0 ? 0.6 : 0.6 + 0.4 * backOut(x)})`,
});
/** Slide in from the right. */
export const slideX = (x: number, d = 60): React.CSSProperties => ({
  opacity: clamp(x * 2),
  transform: `translateX(${(1 - easeOut(x)) * d}px)`,
});

/** An app window with title bar. Position it with style/className. */
export function AppWindow({
  title,
  children,
  className,
  style,
  right,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  right?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-30px_rgb(0_0_0/0.55)] ring-1 ring-black/5",
        className,
      )}
      style={style}
    >
      <div className="flex h-10 items-center gap-2 border-b border-line bg-surface px-4">
        <span className="size-3 rounded-full bg-rose-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-accent-400" />
        <span className="ml-3 text-[13px] font-medium text-ink-600">{title}</span>
        <span className="ml-auto">{right}</span>
      </div>
      {children}
    </div>
  );
}

type Key = { at: number; x: number; y: number };

/** A mouse pointer that glides between keyframes and shows a ripple on clicks. */
export function Cursor({ p, keys, clicks = [] }: { p: number; keys: Key[]; clicks?: number[] }) {
  let x = keys[0].x;
  let y = keys[0].y;
  for (let k = 0; k < keys.length - 1; k++) {
    const a = keys[k];
    const b = keys[k + 1];
    if (p >= a.at && p <= b.at) {
      const e = easeInOut(seg(p, a.at, b.at));
      x = lerp(a.x, b.x, e);
      y = lerp(a.y, b.y, e);
      break;
    }
    if (p > b.at) {
      x = b.x;
      y = b.y;
    }
  }
  const click = clicks.find((c) => p >= c && p <= c + 0.06);
  const r = click === undefined ? 0 : seg(p, click, click + 0.06);
  const pressed = click !== undefined && r < 0.4;
  return (
    <div className="pointer-events-none absolute z-50" style={{ left: x, top: y }}>
      {click !== undefined && (
        <span
          className="absolute -top-6 -left-6 size-12 rounded-full border-2 border-sun-400"
          style={{ opacity: 1 - r, transform: `scale(${0.4 + r})` }}
        />
      )}
      <svg
        width="26"
        height="30"
        viewBox="0 0 26 30"
        className="drop-shadow-[0_4px_6px_rgb(0_0_0/0.35)]"
        style={{ transform: `scale(${pressed ? 0.85 : 1})`, transformOrigin: "0 0" }}
      >
        <path
          d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20 17 Z"
          fill="#fff"
          stroke="#062f3a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** A toast that slides up from the bottom of its window. */
export function Toast({ x, text, className }: { x: number; text: string; className?: string }) {
  return (
    <div
      className={cn(
        "absolute flex items-center gap-2.5 rounded-xl bg-night-900 px-4 py-3 text-[14px] font-medium text-white shadow-2xl",
        className,
      )}
      style={rise(x, 20)}
    >
      <span className="grid size-5 place-items-center rounded-full bg-sun-400 text-[11px] font-bold text-night-950">
        ✓
      </span>
      {text}
    </div>
  );
}

/** A big step number badge for the tour. */
export function StepBadge({ n, x }: { n: number; x: number }) {
  return (
    <span
      className="absolute top-1.5 left-6 z-50 grid size-14 place-items-center rounded-full bg-linear-to-br from-brand-400 to-ocean-500 text-[26px] font-bold text-white shadow-[0_12px_30px_-8px_rgb(24_168_168/0.8)] ring-4 ring-white/80"
      style={pop(x)}
    >
      {n}
    </span>
  );
}

/** Three typing dots. */
export function Dots({ p }: { p: number }) {
  return (
    <span className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-2 rounded-full bg-accent-500"
          style={{ opacity: 0.3 + 0.7 * Math.abs(Math.sin((p * 14 + i * 0.6) % Math.PI)) }}
        />
      ))}
    </span>
  );
}
