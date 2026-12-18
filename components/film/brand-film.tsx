"use client";
/* eslint-disable @next/next/no-img-element -- the mark inside the film stage is scaled with it */

import { Film, type Scene } from "./engine";
import { backOut, clamp, easeInOut, easeOut, lerp, seg, typed } from "./kit";

/**
 * "From ledger to intelligence": a 26-second silent motion graphic about GroNiq, drawn in code.
 *
 *   1  A bahi-khata ledger is written by hand.            (0 – 4.9 s)
 *   2  It becomes a software table, and gets faster.     (4.7 – 9.2 s)
 *   3  GST compliance locks in around the GroNiq shield. (9.2 – 14.6 s)
 *   4  You ask in plain words and the books answer.      (14.4 – 22.5 s)
 *   5  A growth line rises into the GroNiq lockup.       (22.2 – 26.5 s)
 *
 * It is one scene, so the acts flow into each other without cuts. Every frame is a pure function of
 * the time t, so it can be scrubbed and exported to MP4 (see README, "Films"). It shows no sample
 * figures and no invented names.
 */

const D = 26.5;
const STAGE_W = 1280;
const STAGE_H = 720;

/** 0 → 1 → 0: fade in over `fi`, hold, fade out over `fo` ending at b. */
const env = (t: number, a: number, b: number, fi = 0.5, fo = 0.5) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));
const mix = (a: [number, number, number], b: [number, number, number], x: number) =>
  `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], x))).join(",")})`;
const caret = (t: number) => Math.floor(t * 2.4) % 2 === 0;

/* ---------- shared pieces ---------- */

/** Big words that slide up out of a mask, one line after another, and slide out again. */
function Headline({
  t,
  lines,
  a,
  b,
  size = 62,
  align = "left",
  accent,
}: {
  t: number;
  lines: string[];
  a: number;
  b: number;
  size?: number;
  align?: "left" | "center";
  accent?: number;
}) {
  const out = easeInOut(seg(t, b, b + 0.55));
  return (
    <div style={{ textAlign: align }}>
      {lines.map((line, i) => {
        const x = easeOut(seg(t, a + i * 0.16, a + i * 0.16 + 0.7));
        return (
          <div key={line} style={{ overflow: "hidden", paddingBottom: size * 0.14, marginBottom: -size * 0.14 }}>
            <div
              className={i === accent ? "text-gradient-night" : undefined}
              style={{
                fontSize: size,
                lineHeight: 1.06,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                color: i === accent ? undefined : "#fff",
                transform: `translateY(${(1 - x) * 118 - out * 118}%)`,
              }}
            >
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Kicker({
  t,
  a,
  b,
  children,
  style,
}: {
  t: number;
  a: number;
  b: number;
  children: string;
  style?: React.CSSProperties;
}) {
  const e = env(t, a, b, 0.5, 0.4);
  return (
    <div
      className="absolute text-[15px] font-semibold tracking-[0.32em] text-sun-400 uppercase"
      style={{ opacity: e, transform: `translateY(${(1 - e) * 10}px)`, ...style }}
    >
      {children}
    </div>
  );
}

/** A hand-written scribble: little waves that stand in for handwriting. */
function scribble(x0: number, y: number, len: number, seed: number) {
  let d = `M${x0} ${y}`;
  let x = x0;
  let k = 0;
  while (x < x0 + len) {
    const w = 7 + ((seed * 7 + k * 13) % 6);
    const a = 4 + ((seed * 5 + k * 11) % 5);
    d += ` q ${w / 2} ${-a} ${w} 0 q ${w / 2} ${a * 0.9} ${w * 0.8} 0`;
    x += w * 1.8;
    k++;
  }
  return d;
}

/* ---------- acts 1 and 2: the ledger becomes software ---------- */

const ROWS = 12;
const CHIP = [
  "#d3f1ef",
  "#d3f1ef",
  "#ffefcc",
  "#d3f1ef",
  "#fde2e4",
  "#d3f1ef",
  "#d3f1ef",
  "#ffefcc",
  "#d3f1ef",
  "#d3f1ef",
  "#fde2e4",
  "#d3f1ef",
];

function LedgerCard({ t }: { t: number }) {
  const W = 440;
  const H = 566;
  const morph = easeInOut(seg(t, 4.8, 6.2));
  const gone = easeInOut(seg(t, 8.9, 9.7));
  const enter = easeOut(seg(t, 0, 1));
  const rot = lerp(-3.5, 0, morph);
  const scale = lerp(1, 0.22, gone);
  // it drops towards the point where the shield draws itself (the middle of the stage)
  const x = lerp(0, 310, gone);
  const y = lerp(0, -34, gone);
  const opacity = enter * (1 - seg(t, 9.05, 9.75));
  const lineTone = mix([150, 130, 100], [229, 231, 235], morph);
  const sweep = seg(t, 6.3, 7.9);
  return (
    <div
      className="absolute"
      style={{
        left: 110,
        top: 77,
        width: W,
        height: H,
        opacity,
        transform: `translate(${x}px, ${y + (1 - enter) * 50}px) rotate(${rot}deg) scale(${scale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: lerp(10, 22, morph),
          background: mix([246, 236, 214], [255, 255, 255], morph),
          boxShadow: `0 ${lerp(26, 50, morph)}px ${lerp(60, 90, morph)}px -24px rgb(0 0 0 / ${lerp(0.55, 0.6, morph)})`,
        }}
      >
        {/* the software header, which grows out of the top of the page */}
        <div
          className="absolute inset-x-0 top-0 origin-top"
          style={{
            height: 60,
            transform: `scaleY(${easeOut(seg(t, 5.0, 5.8))})`,
            background: "linear-gradient(100deg,#0b7d89,#18a8a8)",
          }}
        >
          <span className="absolute top-[22px] left-7 h-4 w-32 rounded-full bg-white/85" />
          <span className="absolute top-[18px] right-7 h-6 w-20 rounded-full bg-sun-400" />
        </div>

        {/* ruled lines */}
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className="absolute h-px origin-left"
            style={{
              left: 22,
              right: 22,
              top: 96 + i * 34,
              background: lineTone,
              opacity: i < 2 ? 1 - morph * 0 : 1,
              transform: `scaleX(${easeOut(seg(t, 0.25 + i * 0.06, 0.8 + i * 0.06))})`,
            }}
          />
        ))}

        {/* the red margin of a bahi-khata */}
        {[76, 83].map((mx) => (
          <span
            key={mx}
            className="absolute top-0 w-[1.6px] origin-top bg-[#d9485a]"
            style={{
              left: mx,
              height: H,
              opacity: 0.7 * (1 - seg(t, 4.8, 5.5)),
              transform: `scaleY(${easeOut(seg(t, 0.3, 1.3))})`,
            }}
          />
        ))}

        {/* handwriting */}
        <svg width={W} height={H} className="absolute inset-0" style={{ opacity: 1 - seg(t, 4.8, 5.5) }}>
          {Array.from({ length: ROWS }, (_, i) => {
            const y = 96 + i * 34 + 24 - 8;
            const start = 0.75 + i * 0.17;
            const nameLen = 90 + ((i * 47) % 100);
            return (
              <g key={i} fill="none" stroke="#1e2f5e" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
                <path
                  d={scribble(100, y - 24, nameLen, i + 1)}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - easeOut(seg(t, start, start + 0.5))}
                />
                <path
                  d={scribble(318, y - 24, 56, i + 3)}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - easeOut(seg(t, start + 0.25, start + 0.65))}
                />
              </g>
            );
          })}
        </svg>

        {/* the same rows as software */}
        {Array.from({ length: ROWS }, (_, i) => {
          const r = seg(t, 5.3 + i * 0.07, 5.9 + i * 0.07);
          const top = 96 + i * 34 + 7;
          return (
            <div key={i} className="absolute inset-x-0" style={{ top, height: 20, opacity: clamp(r * 2) }}>
              <span
                className="absolute left-7 h-2.5 origin-left rounded-full bg-[#cbd5e1]"
                style={{ top: 5, width: 110 + ((i * 53) % 70), transform: `scaleX(${easeOut(r)})` }}
              />
              <span
                className="absolute h-[18px] origin-left rounded-full"
                style={{ left: 252, top: 1, width: 56, background: CHIP[i], transform: `scaleX(${easeOut(r)})` }}
              />
              <span
                className="absolute h-2.5 origin-right rounded-full bg-ink-800/75"
                style={{ right: 28, top: 5, width: 40 + ((i * 29) % 24), transform: `scaleX(${easeOut(r)})` }}
              />
            </div>
          );
        })}

        {/* a scan that runs down the rows, as the software reads them */}
        <div
          className="absolute inset-x-0"
          style={{
            top: lerp(70, H - 40, easeInOut(sweep)),
            height: 70,
            opacity: sweep > 0 && sweep < 1 ? Math.sin(sweep * Math.PI) : 0,
            background: "linear-gradient(180deg, transparent, rgb(24 168 168 / 0.22), transparent)",
          }}
        />
      </div>
    </div>
  );
}

/* ---------- act 3: the shield, and compliance locking in ---------- */

const CHIPS = ["GSTR-1", "GSTR-3B", "GSTR-2B", "E-way bill", "TDS"];

function Shield({ t }: { t: number }) {
  const gather = easeInOut(seg(t, 14.0, 15.1));
  const cx = lerp(640, 96, gather);
  const cy = lerp(326, 84, gather);
  const s = lerp(1.08, 0.2, gather);
  const opacity = seg(t, 9.3, 9.9) * (1 - seg(t, 22.0, 22.6));
  const draw = (a: number, b: number) => 1 - easeOut(seg(t, a, b));
  return (
    <div
      className="absolute"
      style={{ left: cx - 210, top: cy - 210, width: 420, height: 420, opacity, transform: `scale(${s})` }}
    >
      <div
        className="absolute -inset-24 rounded-full"
        style={{
          opacity: 0.9 * (1 - gather),
          background: "radial-gradient(closest-side, rgb(24 168 168 / 0.4), rgb(36 156 192 / 0.12) 60%, transparent)",
        }}
      />
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(0 24px 40px rgb(4 34 43 / 0.6))" }}
      >
        <defs>
          <linearGradient id="bf-shield" x1="0.1" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#249cc0" />
            <stop offset="0.45" stopColor="#18a8a8" />
            <stop offset="1" stopColor="#0b7d89" />
          </linearGradient>
          <linearGradient id="bf-arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#18a8a8" />
            <stop offset="1" stopColor="#0b7d89" />
          </linearGradient>
          <linearGradient id="bf-check" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" />
            <stop offset="0.55" stopColor="#f8b030" />
            <stop offset="1" stopColor="#f29a12" />
          </linearGradient>
        </defs>
        <path
          d="M322 72 C 252 44, 150 46, 80 78 C 70 192, 104 300, 196 352"
          fill="none"
          stroke="url(#bf-shield)"
          strokeWidth="26"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={draw(9.5, 10.8)}
        />
        <path
          d="M150 344 C 238 330, 312 250, 340 104"
          fill="none"
          stroke="url(#bf-arrow)"
          strokeWidth="24"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={draw(10.3, 11.3)}
        />
        <path
          d="M351 46 L 378 112 L 312 100 Z"
          fill="#0b7d89"
          stroke="#0b7d89"
          strokeWidth="8"
          strokeLinejoin="round"
          style={{
            transformBox: "fill-box",
            transformOrigin: "50% 60%",
            transform: `scale(${seg(t, 11.2, 11.7) === 0 ? 0 : backOut(seg(t, 11.2, 11.7))})`,
          }}
        />
        <path
          d="M146 198 L 186 238 L 264 150"
          fill="none"
          stroke="url(#bf-check)"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={draw(10.9, 11.6)}
        />
      </svg>
    </div>
  );
}

function Compliance({ t }: { t: number }) {
  const rings = env(t, 9.6, 14.3, 0.8, 0.6);
  const cx = 640;
  const cy = 326;
  return (
    <>
      {/* orbit rings and spokes */}
      <svg width={STAGE_W} height={STAGE_H} className="absolute inset-0" style={{ opacity: rings }}>
        <ellipse
          cx={cx}
          cy={cy}
          rx={390}
          ry={250}
          fill="none"
          stroke="rgb(167 227 224 / 0.22)"
          strokeWidth="1.2"
          strokeDasharray="2 9"
          strokeLinecap="round"
          transform={`rotate(${t * 2.5} ${cx} ${cy})`}
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={300}
          ry={190}
          fill="none"
          stroke="rgb(167 227 224 / 0.12)"
          strokeWidth="1"
          transform={`rotate(${-t * 3} ${cx} ${cy})`}
        />
        {CHIPS.map((_, k) => {
          const a = ((-90 + k * 72) * Math.PI) / 180;
          const x = cx + 390 * Math.cos(a);
          const y = cy + 250 * Math.sin(a);
          const d = easeOut(seg(t, 11.3 + k * 0.2, 11.9 + k * 0.2));
          return (
            <line
              key={k}
              x1={cx}
              y1={cy}
              x2={lerp(cx, x, d)}
              y2={lerp(cy, y, d)}
              stroke="rgb(61 186 184 / 0.35)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
            />
          );
        })}
      </svg>

      {CHIPS.map((label, k) => {
        const a = ((-90 + k * 72) * Math.PI) / 180;
        const ox = cx + 390 * Math.cos(a);
        const oy = cy + 250 * Math.sin(a);
        const enter = seg(t, 11.3 + k * 0.2, 11.9 + k * 0.2);
        const snap = easeInOut(seg(t, 13.65 + k * 0.06, 14.3 + k * 0.06));
        const ticked = easeOut(seg(t, 11.8 + k * 0.2, 12.2 + k * 0.2));
        const float = Math.sin(t * 1.6 + k * 1.3) * 5 * (1 - snap);
        const x = lerp(ox, cx, snap);
        const y = lerp(oy, cy, snap) + float;
        const sc = enter <= 0 ? 0 : backOut(enter) * (1 - snap * 0.85);
        return (
          <div
            key={label}
            className="absolute flex items-center gap-2.5 rounded-full bg-white py-2 pr-5 pl-2 text-[19px] font-bold whitespace-nowrap text-ink-900 shadow-[0_20px_40px_-14px_rgb(0_0_0/0.6)]"
            style={{
              left: x,
              top: y,
              opacity: clamp(enter * 3) * (1 - snap),
              transform: `translate(-50%, -50%) scale(${sc})`,
            }}
          >
            <span
              className="grid size-8 place-items-center rounded-full"
              style={{ background: mix([226, 232, 240], [11, 125, 137], ticked) }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8.5 L6.5 12 L13 4.5"
                  stroke="#fff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - ticked}
                />
              </svg>
            </span>
            {label}
          </div>
        );
      })}
    </>
  );
}

/* ---------- act 4: ask your books ---------- */

const Q1 = "Which customers should we follow up for payment?";
const Q2 = "Is mahine GST kitna bharna hai?";

function AskAct({ t }: { t: number }) {
  const inX = easeOut(seg(t, 14.6, 15.3));
  const outX = easeInOut(seg(t, 21.9, 22.6));
  const vis = inX * (1 - outX);
  const second = t >= 19.15;
  const text =
    t < 18.9
      ? typed(Q1, seg(t, 15.3, 16.4))
      : t < 19.15
        ? typed(Q1, 1 - seg(t, 18.9, 19.15))
        : typed(Q2, seg(t, 19.2, 20.0));
  const typing = t < 16.4 || (t >= 19.2 && t < 20.0);
  const lang = second ? 1 : 0;

  // answer 1 and 2
  const card1 = easeOut(seg(t, 16.8, 17.35)) * (1 - seg(t, 18.95, 19.25));
  const card2 = easeOut(seg(t, 20.3, 20.8));
  const thinking1 = t > 16.4 && t < 16.85;
  const thinking2 = t > 20.0 && t < 20.35;
  const s1 = typed(
    "Four customers have bills past due. I've ranked them by days overdue, oldest first.",
    seg(t, 17.0, 18.1),
  );
  const s2 = typed(
    "Output GST minus your input credit is what you pay. The full working is in the report.",
    seg(t, 20.45, 21.5),
  );

  return (
    <div style={{ opacity: vis }}>
      <div className="absolute inset-x-0 text-center" style={{ top: 52 }}>
        <Headline t={t} lines={["Now, just ask."]} a={14.5} b={21.9} size={52} align="center" accent={0} />
      </div>
      <div
        className="absolute inset-x-0 text-center text-[21px] text-white/70"
        style={{ top: 122, opacity: env(t, 15.0, 22.0, 0.6, 0.5) }}
      >
        In English, Hindi or Gujarati. Same books, same numbers.
      </div>

      {/* the ask bar */}
      <div
        className="absolute flex items-center gap-4 rounded-[1.4rem] bg-white pr-3 pl-6"
        style={{
          left: 260,
          top: 182,
          width: 760,
          height: 78,
          boxShadow: "0 30px 70px -20px rgb(24 168 168 / 0.55), 0 0 0 6px rgb(61 186 184 / 0.16)",
          transform: `translateY(${(1 - inX) * 40}px)`,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f29a12"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          <path d="M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
        </svg>
        <span className="flex-1 truncate text-[23px] font-medium text-ink-900">
          {text}
          {(typing || caret(t)) && <span className="ml-0.5 inline-block h-[24px] w-[2px] translate-y-1 bg-brand-600" />}
        </span>
        <span className="grid size-[54px] place-items-center rounded-xl bg-accent-400 text-night-950">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </span>
      </div>

      {/* language chips */}
      <div
        className="absolute inset-x-0 flex justify-center gap-3"
        style={{ top: 284, opacity: env(t, 15.6, 22.0, 0.6, 0.5) }}
      >
        {["English", "Hindi", "Gujarati"].map((l, i) => (
          <span
            key={l}
            className="rounded-full px-4 py-1.5 text-[16px] font-semibold"
            style={{
              background: i === lang ? "#f8b030" : "rgb(255 255 255 / 0.1)",
              color: i === lang ? "#04222b" : "rgb(255 255 255 / 0.75)",
            }}
          >
            {l}
          </span>
        ))}
      </div>

      {/* the answer */}
      <AnswerCard
        t={t}
        x={card1}
        thinking={thinking1}
        sentence={s1}
        source="Receivables ageing"
        visual={<Ageing t={t} a={17.35} />}
      />
      <AnswerCard
        t={t}
        x={card2}
        thinking={thinking2}
        sentence={s2}
        source="GSTR-3B summary"
        visual={<Formula t={t} a={20.6} />}
      />
    </div>
  );
}

function AnswerCard({
  t,
  x,
  thinking,
  sentence,
  source,
  visual,
}: {
  t: number;
  x: number;
  thinking: boolean;
  sentence: string;
  source: string;
  visual: React.ReactNode;
}) {
  return (
    <>
      {thinking && (
        <div className="absolute flex items-center gap-3" style={{ left: 260, top: 352 }}>
          <span className="grid size-10 place-items-center rounded-full bg-accent-400 text-night-950">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
            </svg>
          </span>
          <span className="flex gap-1.5 rounded-full bg-white/10 px-5 py-4">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-2.5 rounded-full bg-white"
                style={{ opacity: 0.35 + 0.65 * Math.abs(Math.sin(t * 9 + i * 0.7)) }}
              />
            ))}
          </span>
        </div>
      )}
      <div
        className="absolute grid overflow-hidden rounded-[1.6rem] bg-white"
        style={{
          left: 260,
          top: 338,
          width: 760,
          height: 300,
          gridTemplateColumns: "1.05fr 0.95fr",
          opacity: clamp(x * 1.5),
          transform: `translateY(${(1 - x) * 36}px) scale(${0.97 + 0.03 * x})`,
          boxShadow: "0 40px 90px -30px rgb(0 0 0 / 0.65)",
          pointerEvents: "none",
          visibility: x <= 0 ? "hidden" : "visible",
        }}
      >
        <div className="flex flex-col justify-between p-8">
          <div>
            <div className="flex items-center gap-2.5 text-[15px] font-semibold text-ink-600">
              <span className="grid size-8 place-items-center rounded-full bg-accent-400 text-night-950">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                </svg>
              </span>
              GroNiq AI
            </div>
            <p className="mt-4 min-h-[110px] text-[24px] leading-[1.3] font-semibold text-ink-900">{sentence}</p>
          </div>
          <div className="flex items-center gap-2.5 text-[15px] text-ink-500">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0b7d89"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M9 13h6M9 17h6" />
            </svg>
            Source: <span className="font-semibold text-ink-900">{source}</span>
          </div>
        </div>
        <div className="flex items-center bg-[#f4faf9] p-8">{visual}</div>
      </div>
    </>
  );
}

function Ageing({ t, a }: { t: number; a: number }) {
  const parts = [
    { w: 46, c: "#18a8a8", l: "0–30 days" },
    { w: 28, c: "#fbc14d", l: "31–60" },
    { w: 16, c: "#d97706", l: "61–90" },
    { w: 10, c: "#f43f5e", l: "90+" },
  ];
  return (
    <div className="w-full">
      <div className="flex h-5 w-full gap-1 overflow-hidden rounded-full">
        {parts.map((p, i) => (
          <span
            key={p.l}
            className="h-full origin-left rounded-full"
            style={{
              width: `${p.w}%`,
              background: p.c,
              transform: `scaleX(${easeOut(seg(t, a + 0.15 + i * 0.12, a + 0.75 + i * 0.12))})`,
            }}
          />
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[16px] text-ink-700">
        {parts.map((p) => (
          <li key={p.l} className="flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ background: p.c }} />
            {p.l}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Formula({ t, a }: { t: number; a: number }) {
  const items = [
    { l: "Output GST", bg: "#d3f1ef", fg: "#0a6872" },
    { l: "Input credit", bg: "#ffefcc", fg: "#92400e" },
    { l: "GST to pay", bg: "#111827", fg: "#ffffff" },
  ];
  return (
    <div className="flex w-full flex-col items-stretch gap-2.5 text-center text-[19px] font-bold">
      {items.map((it, i) => {
        const x = easeOut(seg(t, a + i * 0.2, a + 0.5 + i * 0.2));
        return (
          <div key={it.l}>
            {i > 0 && (
              <div className="pb-2.5 text-[22px] font-bold text-ink-400" style={{ opacity: x }}>
                {i === 1 ? "−" : "="}
              </div>
            )}
            <div
              className="rounded-xl py-3"
              style={{ background: it.bg, color: it.fg, opacity: x, transform: `translateY(${(1 - x) * 12}px)` }}
            >
              {it.l}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- act 5: grow ---------- */

const CURVE = "M -30 690 C 250 690, 450 650, 650 590 S 980 480, 1160 405";

function GrowAct({ t }: { t: number }) {
  const draw = easeInOut(seg(t, 22.3, 23.6));
  const head = seg(t, 23.5, 23.95);
  const enter = seg(t, 22.3, 22.8);
  const lock = easeOut(seg(t, 23.1, 23.9));
  const word = easeOut(seg(t, 23.5, 24.4));
  const sub = easeOut(seg(t, 24.1, 24.8));
  return (
    <div style={{ opacity: enter }}>
      <svg width={STAGE_W} height={STAGE_H} className="absolute inset-0">
        <defs>
          <linearGradient id="bf-curve" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#18a8a8" />
            <stop offset="0.6" stopColor="#3dbab8" />
            <stop offset="1" stopColor="#ffd27a" />
          </linearGradient>
          <linearGradient id="bf-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#18a8a8" stopOpacity="0.32" />
            <stop offset="1" stopColor="#18a8a8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bf-fade-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor="#fff" />
            <stop offset="0.88" stopColor="#000" />
          </linearGradient>
          <mask id="bf-fade" maskUnits="userSpaceOnUse" x="0" y="0" width={STAGE_W} height={STAGE_H}>
            <rect width={STAGE_W} height={STAGE_H} fill="url(#bf-fade-g)" />
          </mask>
          <clipPath id="bf-reveal">
            <rect x="-40" y="0" width={lerp(0, 1360, draw)} height={STAGE_H} />
          </clipPath>
        </defs>
        {[470, 560, 650].map((y) => (
          <line key={y} x1="0" x2={STAGE_W} y1={y} y2={y} stroke="rgb(167 227 224 / 0.1)" strokeWidth="1" />
        ))}
        <g clipPath="url(#bf-reveal)">
          <path d={`${CURVE} L 1160 720 L -30 720 Z`} fill="url(#bf-area)" mask="url(#bf-fade)" />
        </g>
        <path
          d={CURVE}
          fill="none"
          stroke="url(#bf-curve)"
          strokeWidth="16"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - draw}
        />
        <g
          style={{
            transformBox: "fill-box",
            transformOrigin: "50% 50%",
            transform: `translate(1160px, 405px) rotate(-22.6deg) scale(${head <= 0 ? 0 : backOut(head)})`,
          }}
        >
          <path d="M-6 -30 L 40 0 L -6 30 Z" fill="#ffd27a" stroke="#ffd27a" strokeWidth="8" strokeLinejoin="round" />
        </g>
      </svg>

      {/* the lockup */}
      <div
        className="absolute inset-x-0 flex items-center justify-center gap-5"
        style={{ top: 96, opacity: lock, transform: `translateY(${(1 - lock) * 24}px)` }}
      >
        <img src="/brand/groniq-mark.webp" alt="" width={96} height={96} className="size-24 object-contain" />
        <span className="text-[76px] leading-none font-bold tracking-tight text-white">GroNiq</span>
        <span className="rounded-2xl bg-accent-400 px-4 py-1.5 text-[36px] font-bold text-night-950">+AI</span>
      </div>
      <div
        className="absolute inset-x-0 text-center"
        style={{ top: 232, opacity: word, transform: `translateY(${(1 - word) * 22}px)` }}
      >
        <span className="text-[54px] font-bold tracking-[-0.03em] text-white">Accounting that </span>
        <span className="text-gradient-night text-[54px] font-bold tracking-[-0.03em]">answers back.</span>
      </div>
      <div
        className="absolute inset-x-0 text-center text-[22px] tracking-wide text-white/70"
        style={{ top: 322, opacity: sub, transform: `translateY(${(1 - sub) * 14}px)` }}
      >
        GST-ready accounting for Indian businesses · groniq.ai
      </div>
    </div>
  );
}

/* ---------- the film ---------- */

/** Drifting specks of light behind everything. */
function Specks({ t }: { t: number }) {
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const size = 2 + (i % 3);
        const x = (i * 173 + 40) % STAGE_W;
        const y = STAGE_H + 20 - ((t * (7 + (i % 5) * 4) + i * 97) % (STAGE_H + 40));
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: x,
              top: y,
              width: size,
              height: size,
              background: i % 4 === 0 ? "#f8b030" : "#a7e3e0",
              opacity: 0.1 + (i % 4) * 0.07,
            }}
          />
        );
      })}
    </>
  );
}

function renderBrand(p: number) {
  const t = p * D;
  const camera = 1 + 0.045 * easeInOut(seg(t, 0, D));
  return (
    <div className="absolute inset-0">
      <Specks t={t} />
      <div className="absolute inset-0" style={{ transform: `scale(${camera})`, transformOrigin: "50% 45%" }}>
        {/* act 1 and 2 titles, to the right of the ledger */}
        <Kicker t={t} a={0.4} b={4.5} style={{ left: 690, top: 196 }}>
          Where it began
        </Kicker>
        <div className="absolute" style={{ left: 690, top: 236 }}>
          <Headline
            t={t}
            lines={["Every business", "starts with a", "ledger."]}
            a={0.55}
            b={4.3}
            size={60}
            accent={2}
          />
        </div>
        <Kicker t={t} a={5.0} b={8.7} style={{ left: 690, top: 196 }}>
          Then came software
        </Kicker>
        <div className="absolute" style={{ left: 690, top: 236 }}>
          <Headline t={t} lines={["Software made", "it faster."]} a={5.15} b={8.6} size={60} accent={1} />
          <div
            className="mt-6 max-w-[470px] text-[24px] leading-snug text-white/70"
            style={{
              opacity: env(t, 6.9, 8.9, 0.6, 0.5),
              transform: `translateY(${(1 - env(t, 6.9, 8.9, 0.6, 0.5)) * 12}px)`,
            }}
          >
            But the answers still waited for a report.
          </div>
        </div>

        <LedgerCard t={t} />

        {/* act 3 */}
        <Compliance t={t} />
        <Kicker t={t} a={10.0} b={14.2} style={{ left: 0, right: 0, top: 596, textAlign: "center" }}>
          Compliance, built in
        </Kicker>
        <div className="absolute inset-x-0" style={{ top: 628 }}>
          <Headline t={t} lines={["GST-ready, from the first entry."]} a={10.2} b={13.5} size={40} align="center" />
        </div>

        <Shield t={t} />

        {/* act 4 */}
        <AskAct t={t} />

        {/* act 5 */}
        <GrowAct t={t} />
      </div>
    </div>
  );
}

export const brandScenes: Scene[] = [
  {
    id: "brand",
    chapter: "From ledger to intelligence",
    duration: D * 1000,
    render: renderBrand,
  },
];

export function BrandFilm({
  className,
  bare,
  autoPlay,
}: {
  className?: string;
  /** No controls: a silent looping picture (home hero). */
  bare?: boolean;
  autoPlay?: boolean;
}) {
  return (
    <Film
      id="brand"
      title="GroNiq: from ledger to intelligence, in 26 seconds"
      scenes={brandScenes}
      className={className}
      autoPlay={autoPlay}
      bare={bare}
      badge={false}
      poster={25500}
    />
  );
}
