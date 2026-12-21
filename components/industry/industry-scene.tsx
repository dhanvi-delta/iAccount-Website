import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { industryBySlug } from "@/content/industries";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/cn";

/**
 * The picture in the hero of every industry page: a flat illustration of the industry, drawn in
 * code in GroNiq's colours, with three small "live" cards floating around it (`heroCards` in
 * content/industries.ts). Each scene has a few gentle loops (smoke, a spinning gear, a swaying
 * crane hook, a moving truck); they stop under "reduce motion" (see globals.css).
 *
 * Palette: teal #18a8a8 / #0b7d89 / #0a6a76, amber #f8b030, cream #fff6d8, mist #e2f4f3, slate #3d5a63.
 */

const TEAL = "#18a8a8";
const DEEP = "#0b7d89";
const DEEPER = "#0a6a76";
const AMBER = "#f8b030";
const CREAM = "#fff6d8";
const SLATE = "#3d5a63";
const GLASS = "#bfeef0";
const MIST = "#e2f4f3";

const spin = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

/** Everything shared by all scenes: the soft backdrop, a dotted ring, ground and a few sparkles. */
function Base({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-hidden className="h-auto w-full">
      <ellipse cx="260" cy="225" rx="236" ry="202" fill={MIST} />
      <circle
        cx="260"
        cy="225"
        r="192"
        fill="none"
        stroke={TEAL}
        strokeOpacity=".22"
        strokeWidth="3"
        strokeDasharray="2 11"
        strokeLinecap="round"
        className="sc-spin-slow"
        style={spin(260, 225)}
      />
      <ellipse cx="260" cy="398" rx="216" ry="20" fill="#bfe3e2" />
      <circle cx="52" cy="104" r="6" fill={AMBER} opacity=".9" />
      <circle cx="478" cy="68" r="5" fill={TEAL} opacity=".7" />
      <path d="M470 150h14M477 143v14" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 236h12M38 230v12" stroke={TEAL} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      {children}
    </svg>
  );
}

function Factory() {
  return (
    <Base>
      {/* chimney, behind the roof */}
      <rect x="316" y="116" width="34" height="124" fill={AMBER} />
      <rect x="316" y="140" width="34" height="10" fill={CREAM} />
      <rect x="316" y="170" width="34" height="10" fill={CREAM} />
      {[0, 1.4, 2.8].map((d) => (
        <circle
          key={d}
          cx="333"
          cy="106"
          r="15"
          fill="#fff"
          className="sc-puff sc-fill"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      {/* storage silo */}
      <rect x="372" y="236" width="64" height="156" rx="32" fill={TEAL} />
      <path d="M374 284h60M374 324h60M374 360h60" stroke={DEEP} strokeWidth="5" opacity=".45" />
      <rect x="380" y="226" width="48" height="16" rx="8" fill={DEEP} />
      {/* the factory, with a sawtooth roof */}
      <path d="M84 232V188l68 44V188l68 44V188l68 44V188l68 44V392H84Z" fill={DEEP} />
      <path
        d="M84 188l68 44M152 188l68 44M220 188l68 44M288 188l68 44"
        stroke="#fff"
        strokeOpacity=".2"
        strokeWidth="3"
      />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={106 + i * 58} y="262" width="40" height="30" rx="6" fill={i === 1 ? AMBER : GLASS} />
      ))}
      <rect x="268" y="318" width="72" height="74" rx="6" fill={CREAM} />
      <path d="M268 336h72M268 354h72M268 372h72" stroke="#ecd68a" strokeWidth="3" />
      <rect x="84" y="384" width="272" height="8" fill="#0a5663" />
      {/* the conveyor, with boxes on it */}
      <rect x="40" y="372" width="170" height="12" rx="6" fill={SLATE} />
      <circle cx="52" cy="378" r="7" fill={AMBER} />
      <circle cx="198" cy="378" r="7" fill={AMBER} />
      {[0, 2, 4].map((d, i) => (
        <rect
          key={i}
          x="50"
          y="350"
          width="26"
          height="22"
          rx="4"
          fill={i === 1 ? TEAL : AMBER}
          className="sc-belt"
          style={{ animationDelay: `-${d}s` }}
        />
      ))}
      {/* a gear, turning */}
      <g className="sc-spin" style={spin(70, 150)}>
        <circle cx="70" cy="150" r="22" fill="none" stroke={AMBER} strokeWidth="10" strokeDasharray="8.6 8.6" />
        <circle cx="70" cy="150" r="20" fill={AMBER} />
        <circle cx="70" cy="150" r="8" fill={MIST} />
      </g>
    </Base>
  );
}

function Pump() {
  return (
    <Base>
      <rect x="64" y="372" width="392" height="18" rx="5" fill="#0a5663" />
      <rect x="132" y="346" width="72" height="28" fill={SLATE} />
      <rect x="344" y="346" width="72" height="28" fill={SLATE} />
      {/* the pipes: in from the left, out through the top and across */}
      <rect x="34" y="250" width="100" height="40" fill={TEAL} />
      <rect x="28" y="242" width="16" height="56" rx="4" fill="#0a5663" />
      <rect x="178" y="86" width="296" height="34" rx="17" fill={TEAL} />
      <rect x="178" y="96" width="44" height="116" fill={TEAL} />
      <rect x="466" y="80" width="16" height="46" rx="4" fill="#0a5663" />
      <path
        d="M40 270h92"
        stroke="#fff"
        strokeOpacity=".75"
        strokeWidth="4"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="sc-flow"
      />
      <path
        d="M200 206V103H470"
        fill="none"
        stroke="#fff"
        strokeOpacity=".75"
        strokeWidth="4"
        strokeDasharray="8 8"
        strokeLinecap="round"
        className="sc-flow"
      />
      {/* the pump casing and its impeller */}
      <circle cx="200" cy="270" r="90" fill={TEAL} />
      <circle cx="200" cy="270" r="72" fill={DEEP} />
      <g className="sc-spin-fast" style={spin(200, 270)}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect
            key={k}
            x="195"
            y="218"
            width="10"
            height="52"
            rx="5"
            fill={MIST}
            transform={`rotate(${k * 60} 200 270)`}
          />
        ))}
      </g>
      <circle cx="200" cy="270" r="15" fill={AMBER} />
      {/* shaft and motor */}
      <rect x="290" y="262" width="42" height="16" fill="#9db4ba" />
      <rect x="330" y="212" width="130" height="116" rx="18" fill={DEEPER} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={352 + i * 17} y="226" width="6" height="88" rx="3" fill="#fff" opacity=".22" />
      ))}
      <rect x="454" y="240" width="16" height="60" rx="6" fill={SLATE} />
      <rect x="346" y="196" width="40" height="18" rx="4" fill={AMBER} />
    </Base>
  );
}

function Construction() {
  return (
    <Base>
      {/* the building going up */}
      <rect x="84" y="368" width="252" height="12" fill="#0a5663" />
      {[96, 208, 320].map((x) => (
        <rect key={x} x={x} y="184" width="14" height="186" fill={DEEP} />
      ))}
      <rect x="84" y="300" width="252" height="12" fill={DEEPER} />
      <rect x="84" y="232" width="252" height="12" fill={DEEPER} />
      <rect x="112" y="316" width="92" height="50" rx="3" fill={GLASS} />
      <rect x="224" y="316" width="94" height="50" rx="3" fill={GLASS} />
      <rect x="112" y="250" width="92" height="48" rx="3" fill={GLASS} />
      <path d="M224 252v44M240 252v44M256 252v44M272 252v44M288 252v44M304 252v44" stroke="#9db4ba" strokeWidth="3" />
      <path d="M102 184v-20M214 184v-20M326 184v-20" stroke={AMBER} strokeWidth="4" strokeLinecap="round" />
      {/* the tower crane */}
      <rect x="370" y="368" width="48" height="14" rx="3" fill={SLATE} />
      <rect x="386" y="96" width="14" height="274" fill={AMBER} />
      <path d="M386 370l14-34-14-34 14-34-14-34 14-34-14-34 14-34-14-34" fill="none" stroke="#e79a14" strokeWidth="3" />
      <path d="M393 52l-14 42h28Z" fill={AMBER} />
      <rect x="150" y="90" width="330" height="12" rx="3" fill={AMBER} />
      <path d="M393 52L156 92M393 52L470 92" stroke="#e79a14" strokeWidth="2" />
      <rect x="440" y="102" width="30" height="30" rx="3" fill={SLATE} />
      <rect x="376" y="102" width="30" height="24" rx="4" fill={CREAM} />
      <g className="sc-sway" style={spin(232, 100)}>
        <rect x="220" y="98" width="24" height="12" rx="3" fill={SLATE} />
        <path d="M232 110v86" stroke={SLATE} strokeWidth="2.5" />
        <path d="M214 196h36" stroke={SLATE} strokeWidth="3" strokeLinecap="round" />
        <rect x="200" y="200" width="64" height="16" rx="3" fill={DEEP} />
        <rect x="200" y="200" width="64" height="5" fill={TEAL} />
      </g>
      {/* a cone and a hard hat on the ground */}
      <path d="M440 392l10-34 10 34Z" fill="#f07a46" />
      <rect x="436" y="390" width="28" height="6" rx="2" fill={SLATE} />
      <path d="M62 392a30 22 0 0 1 60 0Z" fill={AMBER} />
      <rect x="54" y="388" width="76" height="8" rx="4" fill="#e79a14" />
    </Base>
  );
}

function Trading() {
  return (
    <Base>
      {/* the warehouse */}
      <path d="M40 196L156 146l116 50Z" fill={DEEPER} />
      <rect x="48" y="196" width="216" height="196" fill={DEEP} />
      <rect x="86" y="256" width="140" height="136" fill={MIST} />
      <path d="M86 276h140M86 296h140M86 316h140" stroke="#bcd9d8" strokeWidth="3" />
      <rect x="96" y="344" width="34" height="30" rx="3" fill={AMBER} />
      <rect x="136" y="354" width="34" height="20" rx="3" fill={TEAL} />
      <rect x="104" y="318" width="26" height="26" rx="3" fill={TEAL} />
      <rect x="116" y="212" width="80" height="26" rx="6" fill={CREAM} />
      <path d="M128 225h56" stroke="#e0c46a" strokeWidth="5" strokeLinecap="round" />
      {/* the road */}
      <rect x="20" y="394" width="480" height="12" rx="6" fill={SLATE} />
      <path
        d="M30 400h460"
        stroke="#fff"
        strokeOpacity=".85"
        strokeWidth="3"
        strokeDasharray="12 12"
        className="sc-flow"
      />
      {/* the truck, rolling a little back and forth */}
      <g className="sc-drive">
        <rect x="236" y="296" width="196" height="88" rx="8" fill="#fff" />
        <rect x="236" y="338" width="196" height="12" fill={TEAL} />
        <rect x="248" y="312" width="64" height="12" rx="3" fill={MIST} />
        <path d="M432 316v68h60v-38l-26-30Z" fill={AMBER} />
        <path d="M446 324h18l20 22h-38Z" fill={GLASS} />
        {[290, 344, 458].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="388" r="17" fill="#2f4750" />
            <circle cx={cx} cy="388" r="7" fill="#9db4ba" />
            <rect
              x={cx - 1.5}
              y="374"
              width="3"
              height="28"
              rx="1.5"
              fill="#2f4750"
              className="sc-spin-fast"
              style={spin(cx, 388)}
            />
          </g>
        ))}
      </g>
    </Base>
  );
}

function ColdSolar() {
  return (
    <Base>
      {/* the sun */}
      <g className="sc-spin-slow" style={spin(436, 100)}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x="433"
            y="48"
            width="6"
            height="16"
            rx="3"
            fill={AMBER}
            transform={`rotate(${i * 30} 436 100)`}
          />
        ))}
      </g>
      <circle cx="436" cy="100" r="30" fill={AMBER} />
      {/* the cold store */}
      <rect x="48" y="196" width="214" height="196" rx="12" fill="#fff" />
      <path
        d="M78 226v166M108 226v166M138 226v166M168 226v166M198 226v166M228 226v166"
        stroke="#d3e8ea"
        strokeWidth="3"
      />
      <path d="M48 208a12 12 0 0 1 12-12h190a12 12 0 0 1 12 12v22H48Z" fill={TEAL} />
      <g className="sc-spin-slow" style={spin(155, 286)}>
        <path d="M155 254v64M127 270l56 32M127 302l56-32" stroke={TEAL} strokeWidth="7" strokeLinecap="round" />
        <circle cx="155" cy="286" r="8" fill="#fff" stroke={TEAL} strokeWidth="5" />
      </g>
      <rect x="118" y="332" width="74" height="60" rx="5" fill={GLASS} />
      <path d="M186 362v10" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="sc-twinkle" style={{ animationDelay: `${i * 1.1}s` }}>
          <path
            d={`M${290 + i * 34} ${204 - (i % 2) * 14}v10M${285 + i * 34} ${209 - (i % 2) * 14}h10`}
            stroke={TEAL}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* solar panels on stands */}
      {[268, 338, 408].map((x) => (
        <g key={x}>
          <path d={`M${x + 33} 356v36`} stroke={SLATE} strokeWidth="5" />
          <path
            d={`M${x} 356l22-36h46l-22 36Z`}
            fill="#0a4f5c"
            stroke={GLASS}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d={`M${x + 22} 356l22-36M${x + 44} 356l22-36M${x + 11} 338h58`}
            stroke={GLASS}
            strokeWidth="1.8"
            opacity=".7"
          />
          <path d={`M${x + 4} 354l16-27h14l-16 27Z`} fill="#fff" opacity=".15" />
        </g>
      ))}
    </Base>
  );
}

function Campus() {
  return (
    <Base>
      {/* trees */}
      <rect x="38" y="336" width="10" height="56" fill={SLATE} />
      <circle cx="43" cy="320" r="32" fill={TEAL} />
      <rect x="478" y="336" width="10" height="56" fill={SLATE} />
      <circle cx="483" cy="320" r="32" fill={TEAL} />
      {/* the two wings */}
      <rect x="64" y="266" width="100" height="126" fill={DEEPER} />
      <rect x="356" y="266" width="100" height="126" fill={DEEPER} />
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <g key={`${r}${c}`}>
            <rect x={80 + c * 44} y={284 + r * 48} width="30" height="32" rx="5" fill={GLASS} />
            <rect x={372 + c * 44} y={284 + r * 48} width="30" height="32" rx="5" fill={GLASS} />
          </g>
        )),
      )}
      {/* the main hall: pediment, columns, clock and flag */}
      <path d="M262 112v-40" stroke={SLATE} strokeWidth="3" />
      <path d="M263 74h40q-10 8 0 16h-40Z" fill={AMBER} className="sc-flag" />
      <path d="M144 212L260 148l116 64Z" fill={DEEP} />
      <rect x="156" y="212" width="208" height="180" fill={CREAM} />
      <circle cx="260" cy="190" r="18" fill="#fff" stroke={AMBER} strokeWidth="4" />
      <path
        d="M260 190v-11"
        stroke={SLATE}
        strokeWidth="3"
        strokeLinecap="round"
        className="sc-tick"
        style={spin(260, 190)}
      />
      <path d="M260 190h8" stroke={SLATE} strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={172 + i * 50} y="236" width="16" height="124" rx="3" fill="#fff" stroke="#eadcae" />
      ))}
      <path d="M240 372v-34a20 20 0 0 1 40 0v34Z" fill={DEEP} />
      <rect x="146" y="372" width="228" height="10" fill="#cfe3e6" />
      <rect x="136" y="382" width="248" height="10" fill="#bcd9d8" />
      {/* birds */}
      {[0, 5].map((d, i) => (
        <path
          key={i}
          d="M0 0q6-7 12 0q6-7 12 0"
          fill="none"
          stroke={DEEP}
          strokeWidth="2.5"
          strokeLinecap="round"
          className="sc-bird"
          style={{ animationDelay: `-${d}s`, transform: `translateY(${70 + i * 26}px)` }}
        />
      ))}
    </Base>
  );
}

const scenes: Record<string, () => React.JSX.Element> = {
  "manufacturing-engineering": Factory,
  "pump-industry": Pump,
  "construction-epc": Construction,
  "trading-distribution": Trading,
  "cold-storage-solar": ColdSolar,
  education: Campus,
};

/**
 * Where the three cards sit, as Tailwind position classes. They hug the sky and the ground so they
 * cover as little of the picture as possible; a scene whose sky is busy gets its own positions.
 */
const defaultSpots = [
  "top-[3%] left-0 sm:-left-4",
  "top-[0%] right-0 max-sm:top-[13%] sm:-right-4",
  "-bottom-9 left-[6%] max-sm:hidden",
];
const spotsBySlug: Record<string, string[]> = {
  // the sun sits in the top right, so the second card moves down beside the cold store
  "cold-storage-solar": [
    "top-[3%] left-0 sm:-left-4",
    "top-[40%] right-0 sm:-right-4",
    "-bottom-9 left-[6%] max-sm:hidden",
  ],
};

/** The illustration with its three floating cards. */
export function IndustryHeroArt({ slug, className }: { slug: string; className?: string }) {
  const ind = industryBySlug(slug);
  const Scene = scenes[slug];
  if (!ind || !Scene) return null;
  const spots = spotsBySlug[slug] ?? defaultSpots;
  return (
    <div className={cn("relative mx-auto w-full max-w-[34rem]", className)}>
      <Scene />
      {ind.heroCards.map((c, i) => {
        const Icon = icons[c.icon];
        return (
          <div
            key={c.title}
            className={cn(
              "absolute flex max-w-[13.5rem] animate-float items-center gap-2.5 rounded-2xl border border-brand-100 bg-white/95 py-2 pr-3.5 pl-2 shadow-[0_14px_34px_-12px_rgb(11_125_137/0.45)] backdrop-blur max-sm:max-w-[10.5rem] sm:gap-3 sm:py-2.5 sm:pl-2.5",
              spots[i],
            )}
            style={{ animationDelay: `${i * 1.4}s` }}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 sm:size-9">
              <Icon className="size-4 sm:size-[1.15rem]" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] leading-tight font-semibold text-ink-900">{c.title}</span>
              <span className="block text-[11px] leading-snug text-ink-500 max-sm:hidden sm:text-xs">{c.text}</span>
            </span>
            {c.wait ? (
              <span aria-hidden className="size-2.5 shrink-0 animate-pulse rounded-full bg-sun-400" />
            ) : (
              <span
                aria-hidden
                className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-600 text-white"
              >
                <Check className="size-3" strokeWidth={3.2} />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
