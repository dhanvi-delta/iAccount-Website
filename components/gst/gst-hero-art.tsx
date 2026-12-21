import { Check, FileCheck2, FileUp, Landmark, ReceiptText, ShieldCheck, Truck } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * The picture in the hero of the GST & TDS page: one sales invoice is posted, and a pulse of light
 * runs from it to GSTR-1, GSTR-3B, the e-way bill and TDS, each ticking as it arrives; a purchase
 * bill then runs to GSTR-2B and is matched. The whole thing loops every 10 seconds (keyframes `gh-*`
 * at the end of globals.css). Under "reduce motion" nothing moves and it shows the finished state.
 * No figures: bars stand in for amounts. The SVG holds the backdrop and the lines, the labels are
 * HTML so they stay readable on phones. Everything is placed in percentages of a 520 x 440 box.
 */

const TEAL = "#18a8a8";
const AMBER = "#f8b030";

/** Tile centres (y, in the 520 x 440 box) and what each one is. */
const tiles = [
  { y: 62, label: "GSTR-1", icon: FileCheck2 },
  { y: 140, label: "GSTR-3B", icon: FileCheck2 },
  { y: 218, label: "E-way bill", short: "E-way", icon: Truck },
  { y: 296, label: "TDS", icon: ReceiptText },
] as const;
const TWOB_Y = 376;
const STEP = 0.55; // seconds between one tile and the next

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const delay = (s: number): CSSProperties => ({ ["--d" as string]: `${s}s` });

function Lines() {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-hidden className="absolute inset-0 h-full w-full">
      <ellipse cx="260" cy="225" rx="236" ry="202" fill="#e2f4f3" />
      <circle
        cx="260"
        cy="225"
        r="196"
        fill="none"
        stroke={TEAL}
        strokeOpacity=".22"
        strokeWidth="3"
        strokeDasharray="2 11"
        strokeLinecap="round"
        className="sc-spin-slow"
        style={{ transformOrigin: "260px 225px" }}
      />
      <circle cx="48" cy="48" r="6" fill={AMBER} opacity=".9" />
      <circle cx="486" cy="418" r="5" fill={TEAL} opacity=".7" />
      <path d="M300 24h14M307 17v14" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
      {tiles.map((t, i) => {
        const d = `M194 170 C 276 170, 270 ${t.y}, 338 ${t.y}`;
        return (
          <g key={t.label}>
            <path
              d={d}
              fill="none"
              stroke={TEAL}
              strokeOpacity=".4"
              strokeWidth="2.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
              className="sc-flow"
            />
            <path
              d={d}
              pathLength={100}
              fill="none"
              stroke={AMBER}
              strokeWidth="5"
              strokeDasharray="9 300"
              strokeLinecap="round"
              className="gh-pulse"
              style={delay(i * STEP)}
            />
          </g>
        );
      })}
      {(() => {
        const d = `M142 360 C 236 360, 262 ${TWOB_Y}, 338 ${TWOB_Y}`;
        return (
          <g>
            <path
              d={d}
              fill="none"
              stroke={TEAL}
              strokeOpacity=".4"
              strokeWidth="2.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
              className="sc-flow"
            />
            <path
              d={d}
              pathLength={100}
              fill="none"
              stroke={TEAL}
              strokeWidth="5"
              strokeDasharray="9 300"
              strokeLinecap="round"
              className="gh-pulse gh-pulse-2b"
            />
          </g>
        );
      })()}
    </svg>
  );
}

function Tile({
  label,
  short,
  icon: Icon,
  y,
  i,
  twoB,
}: {
  label: string;
  short?: string;
  icon: typeof Check;
  y: number;
  i: number;
  twoB?: boolean;
}) {
  return (
    <div
      className={cn(
        "gh-tile absolute flex items-center gap-1.5 rounded-2xl border bg-white px-2 shadow-[0_12px_28px_-14px_rgb(11_125_137/0.55)] sm:gap-2 sm:px-2.5",
        twoB ? "gh-tile-2b border-sun-400" : "border-brand-300",
      )}
      style={{
        left: pct(352, 520),
        width: pct(154, 520),
        top: pct(y - 24, 440),
        height: pct(48, 440),
        ...delay(twoB ? 0 : i * STEP),
      }}
    >
      <span
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-xl max-sm:hidden",
          twoB ? "bg-sun-400/20 text-sun-700" : "bg-brand-50 text-brand-700",
        )}
      >
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 truncate pl-1 text-[12px] font-semibold text-ink-900 sm:pl-0 sm:text-[13px]">
        {short ? (
          <>
            <span className="sm:hidden">{short}</span>
            <span className="max-sm:hidden">{label}</span>
          </>
        ) : (
          label
        )}
      </span>
      <span
        aria-hidden
        className={cn(
          "gh-check grid size-5 shrink-0 place-items-center rounded-full bg-accent-600 text-white",
          twoB && "gh-check-2b",
        )}
        style={delay(twoB ? 0 : i * STEP)}
      >
        <Check className="size-3" strokeWidth={3.2} />
      </span>
    </div>
  );
}

function Bars({ widths }: { widths: string[] }) {
  return (
    <div className="space-y-1.5">
      {widths.map((w, i) => (
        <div key={i} className="flex items-center justify-between gap-2">
          <span className="h-1.5 rounded-full bg-ink-400/30" style={{ width: w }} />
          <span className="h-1.5 w-[18%] rounded-full bg-ink-400/30" />
        </div>
      ))}
    </div>
  );
}

const cards = [
  {
    icon: ShieldCheck,
    title: "Straight from your books",
    text: "No second software",
    pos: "left-[1%] top-[-4%] max-sm:left-0",
  },
  {
    icon: Landmark,
    title: "ClearTax filing partner",
    text: "GST & e-invoice filing",
    pos: "left-[34%] top-[91%] max-sm:hidden",
    delayS: 1.4,
  },
] as const;

export function GstHeroArt({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-[520/440] w-full max-w-[34rem]", className)}>
      <Lines />

      {/* The sales invoice */}
      <div
        className="absolute -rotate-3 rounded-2xl border border-amber-200/70 bg-[#fff6d8] p-3 shadow-[0_18px_36px_-16px_rgb(61_90_99/0.55)] sm:p-4"
        style={{ left: pct(22, 520), top: pct(70, 440), width: pct(172, 520), height: pct(222, 440) }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-bold tracking-wide text-ink-900 uppercase">Tax invoice</span>
          <FileUp className="size-3.5 text-brand-700 max-sm:hidden" aria-hidden />
        </div>
        <div className="mt-2 h-px bg-ink-400/30" />
        <div className="mt-3">
          <Bars widths={["46%", "58%", "38%", "52%"]} />
        </div>
        <div className="mt-3 h-px bg-ink-400/30" />
        <div className="mt-3 space-y-1.5">
          <div className="flex justify-between">
            <span className="h-1.5 w-[30%] rounded-full bg-ink-400/30" />
            <span className="h-1.5 w-[18%] rounded-full bg-ink-400/30" />
          </div>
          <div className="flex justify-between">
            <span className="h-1.5 w-[22%] rounded-full bg-brand-600/60" />
            <span className="h-1.5 w-[18%] rounded-full bg-brand-600/60" />
          </div>
        </div>
        <span
          style={{ transform: "rotate(-12deg)" }}
          className="gh-stamp absolute right-2 bottom-3 rounded-md border-2 border-sun-500 px-1.5 py-0.5 text-[12px] font-extrabold tracking-wider text-sun-600 uppercase"
        >
          Posted
        </span>
      </div>

      {tiles.map((t, i) => (
        <Tile key={t.label} label={t.label} short={"short" in t ? t.short : undefined} icon={t.icon} y={t.y} i={i} />
      ))}

      {/* The purchase bill, matched against GSTR-2B */}
      <div
        className="absolute rotate-2 rounded-xl border border-brand-100 bg-white p-2 shadow-[0_12px_26px_-14px_rgb(61_90_99/0.5)]"
        style={{ left: pct(22, 520), top: pct(330, 440), width: pct(120, 520), height: pct(62, 440) }}
      >
        <span className="block text-[12px] leading-none font-bold whitespace-nowrap text-ink-700">Purchase bill</span>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1.5 w-[70%] rounded-full bg-ink-400/30" />
          <span className="block h-1.5 w-[45%] rounded-full bg-ink-400/30" />
        </div>
      </div>
      <Tile label="GSTR-2B" icon={FileUp} y={TWOB_Y} i={0} twoB />

      {cards.map((c, i) => (
        <div
          key={c.title}
          className={cn(
            "absolute flex max-w-[13.5rem] animate-float items-center gap-2.5 rounded-2xl border border-brand-100 bg-white/95 py-2 pr-3.5 pl-2 shadow-[0_14px_34px_-12px_rgb(11_125_137/0.45)] backdrop-blur max-sm:max-w-[10.5rem] sm:py-2.5 sm:pl-2.5",
            c.pos,
          )}
          style={{ animationDelay: `${i * 1.4}s` }}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 sm:size-9">
            <c.icon className="size-4 sm:size-[1.15rem]" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] leading-tight font-semibold text-ink-900">{c.title}</span>
            <span className="block text-xs leading-snug text-ink-500 max-sm:hidden">{c.text}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
