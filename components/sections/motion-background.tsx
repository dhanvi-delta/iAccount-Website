import { cn } from "@/lib/cn";

/**
 * GroNiq backdrop: soft teal, blue and amber glows, and the rising growth arrow
 * from the GroNiq mark sweeping up across the section.
 */
export function MotionBackground({ className, swoosh = true }: { className?: string; swoosh?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-48 right-[-12%] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(61_186_184/0.26),transparent)]" />
      <div className="absolute top-10 right-[18%] size-[26rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_156_192/0.14),transparent)]" />
      <div className="absolute top-1/3 -left-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(248_176_48/0.14),transparent)]" />
      {swoosh && (
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[78%] w-full">
          <defs>
            <linearGradient id="grow-band" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#18a8a8" stopOpacity="0" />
              <stop offset="0.45" stopColor="#18a8a8" stopOpacity="0.22" />
              <stop offset="1" stopColor="#249cc0" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          {/* The growth band, thin at the start and wider as it rises */}
          <path
            d="M-60 590 C 420 560, 900 430, 1310 150 L 1336 178 C 930 470, 440 600, -60 604 Z"
            fill="url(#grow-band)"
          />
          {/* Arrow head */}
          <path d="M1268 120 L 1392 86 L 1352 206 Z" fill="#249cc0" fillOpacity="0.32" />
          <path
            d="M-60 540 C 440 520, 920 400, 1300 120"
            fill="none"
            stroke="#18a8a8"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
