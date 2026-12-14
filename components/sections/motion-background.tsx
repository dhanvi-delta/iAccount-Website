import { cn } from "@/lib/cn";

/**
 * "Money in Motion" backdrop: soft aqua and leaf glows plus the sweeping curve
 * from the iAccount mark (the person catching the notes).
 */
export function MotionBackground({ className, swoosh = true }: { className?: string; swoosh?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-48 right-[-12%] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(82_192_194/0.28),transparent)]" />
      <div className="absolute top-1/3 -left-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(103_173_76/0.14),transparent)]" />
      {swoosh && (
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full">
          <defs>
            <linearGradient id="swoosh-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1aabab" stopOpacity="0" />
              <stop offset="0.35" stopColor="#52c0c2" stopOpacity="0.35" />
              <stop offset="1" stopColor="#67ad4c" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            d="M-40 120 C 260 520, 760 610, 1480 420 L 1480 470 C 760 660, 240 600, -40 180 Z"
            fill="url(#swoosh-g)"
          />
          <path
            d="M-40 260 C 320 560, 820 600, 1480 520"
            fill="none"
            stroke="#52c0c2"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </div>
  );
}
