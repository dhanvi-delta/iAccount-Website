"use client";
/* eslint-disable @next/next/no-img-element -- the mark inside the film stage is scaled with it */

import { Check } from "lucide-react";
import { useMemo } from "react";
import { industryBySlug } from "@/content/industries";
import { icons } from "@/lib/icons";
import { Film, type Scene } from "./engine";
import { easeInOut, easeOut, lerp, seg } from "./kit";

/**
 * The hero film of every industry page: "How work moves in {industry}", as a silent looping scene.
 *
 *   intro     the industry's icon draws itself inside a ring, with its name
 *   journey   a glowing token travels along a track; each stop (a step from `flow` in
 *             content/industries.ts) lights up, pulses, and its title and sentence appear above
 *   outro     every stop glows in a wave, then the industry's one-line promise and the GroNiq mark
 *
 * One component serves all six industries: the steps, icons and words come from the content file,
 * and the length follows the number of steps. Every frame is a pure function of time t, like the
 * other films, so it scrubs and pauses exactly. It shows no figures.
 */

const W = 1280;
const H = 720;
const TRACK_Y = 508;
const X0 = 150;
const X1 = 1130;
const STOP = 96; // the size of a stop

const INTRO = 3.0; // the track begins here
const FIRST = INTRO + 0.9; // the token reaches the first stop
const GAP = 2.3; // seconds per step
const TRAVEL = 0.95; // seconds the token spends between stops
const OUTRO = 3.4;

const env = (t: number, a: number, b: number, fi = 0.5, fo = 0.4) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

function timing(n: number) {
  const arrive = (i: number) => FIRST + i * GAP;
  const lastArrive = arrive(n - 1);
  const outroAt = lastArrive + 2.0;
  return { arrive, outroAt, D: outroAt + OUTRO };
}

function IndustryScene({ slug, t }: { slug: string; t: number }) {
  const ind = industryBySlug(slug);
  if (!ind) return null;
  const steps = ind.flow;
  const n = steps.length;
  const { arrive, outroAt, D } = timing(n);
  const stopX = (i: number) => X0 + (i * (X1 - X0)) / (n - 1);
  const Industry = icons[ind.icon];

  // Where the token is: it rests on a stop, then glides to the next one.
  let tokenX = stopX(0);
  let speed = 0;
  for (let i = 1; i < n; i++) {
    const k = seg(t, arrive(i) - TRAVEL, arrive(i));
    if (k > 0) {
      tokenX = lerp(stopX(i - 1), stopX(i), easeInOut(k));
      speed = k < 1 ? Math.sin(Math.PI * k) : 0;
    }
  }
  const tokenIn = easeOut(seg(t, INTRO - 0.1, INTRO + 0.5));
  const trackIn = easeOut(seg(t, INTRO - 0.4, INTRO + 0.9));
  const outro = seg(t, outroAt, outroAt + 0.8);
  const promise = easeOut(seg(t, outroAt + 0.45, outroAt + 1.3));
  const fadeEnd = 1 - seg(t, D - 0.55, D);

  // The camera creeps in and follows the token a little.
  const camera = 1 + 0.045 * easeInOut(seg(t, 0, D));
  const pan = -(tokenX - W / 2) * 0.035 * trackIn;

  // Which step is "current": the last one the token has reached.
  let current = -1;
  for (let i = 0; i < n; i++) if (t >= arrive(i)) current = i;

  // The token melts into the stop it reaches and re-forms when it sets off again.
  let tokenAlpha = tokenIn;
  if (current >= 0) {
    const leaves = current < n - 1 ? seg(t, arrive(current + 1) - TRAVEL, arrive(current + 1) - TRAVEL + 0.2) : 0;
    tokenAlpha = tokenIn * (1 - easeOut(seg(t, arrive(current), arrive(current) + 0.3)) * (1 - leaves));
  }

  return (
    <div className="absolute inset-0" style={{ opacity: fadeEnd }}>
      {/* drifting specks of light */}
      {Array.from({ length: 26 }, (_, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: (i * 173 + 40) % W,
            top: H + 20 - ((t * (7 + (i % 5) * 4) + i * 97) % (H + 40)),
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            background: i % 4 === 0 ? "#f8b030" : "#a7e3e0",
            opacity: 0.1 + (i % 4) * 0.07,
          }}
        />
      ))}

      <div
        className="absolute inset-0"
        style={{ transform: `translateX(${pan}px) scale(${camera})`, transformOrigin: "50% 48%" }}
      >
        {/* a huge, faint ring with the industry's icon, turning slowly behind everything */}
        <div
          className="absolute"
          style={{ right: -70, top: -70, width: 520, height: 520, opacity: 0.55 * (1 - 0.35 * trackIn) }}
        >
          <div
            className="absolute inset-0 rounded-full border border-dashed border-white/15"
            style={{ transform: `rotate(${t * 4}deg)` }}
          />
          <div className="absolute inset-16 rounded-full border border-white/10" />
          <div className="absolute inset-0 grid place-items-center text-brand-300/25">
            <Industry size={190} strokeWidth={1} />
          </div>
        </div>

        {/* intro: the industry's icon and name */}
        <Intro t={t} name={ind.name} icon={ind.icon} until={INTRO} />

        {/* the track */}
        <div className="absolute" style={{ left: X0, width: X1 - X0, top: TRACK_Y - 2, height: 4, opacity: trackIn }}>
          <div
            className="absolute inset-0 rounded-full bg-white/12"
            style={{ transform: `scaleX(${trackIn})`, transformOrigin: "0 50%" }}
          />
          {/* the part already travelled */}
          <div
            className="absolute top-0 left-0 h-full rounded-full"
            style={{
              width: Math.max(0, tokenX - X0),
              background: "linear-gradient(90deg,#18a8a8,#f8b030)",
              boxShadow: "0 0 18px rgba(248,176,48,.45)",
            }}
          />
          {/* dashes flowing toward the right, ahead of the token */}
          <div
            className="absolute top-0 h-full opacity-60"
            style={{
              left: tokenX - X0,
              right: 0,
              backgroundImage: "repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 10px,transparent 10px 24px)",
              backgroundPosition: `${-t * 70}px 0`,
              maskImage: "linear-gradient(90deg,#000,transparent)",
            }}
          />
        </div>

        {/* the stops */}
        {steps.map((s, i) => {
          const Icon = icons[s.icon];
          const born = easeOut(seg(t, INTRO + 0.1 + i * 0.12, INTRO + 0.75 + i * 0.12));
          const lit = easeOut(seg(t, arrive(i) - 0.15, arrive(i) + 0.4));
          const isCurrent = i === current && outro === 0;
          const sinceArrive = t - arrive(i);
          const ring = (d: number) => {
            const k = seg(sinceArrive, d, d + 1.1);
            return k > 0 && k < 1 ? { scale: 1 + k * 1.15, opacity: 0.55 * (1 - k) } : null;
          };
          // In the outro a wave of light runs across the stops.
          const wave =
            outro > 0 ? Math.max(0, 1 - Math.abs(seg(t, outroAt, outroAt + 1.6) * (n + 1) - (i + 1)) / 1.2) : 0;
          const size = STOP * (1 + 0.14 * (isCurrent ? lit : 0) + 0.08 * wave);
          return (
            <div key={s.label}>
              {[0, 0.28].map((d) => {
                const r = ring(d);
                return (
                  r && (
                    <span
                      key={d}
                      className="absolute rounded-[28px] border-2 border-sun-400"
                      style={{
                        left: stopX(i) - STOP / 2,
                        top: TRACK_Y - STOP / 2,
                        width: STOP,
                        height: STOP,
                        opacity: r.opacity,
                        transform: `scale(${r.scale})`,
                      }}
                    />
                  )
                );
              })}
              <div
                className="absolute grid place-items-center rounded-[28px] text-white"
                style={{
                  left: stopX(i) - size / 2,
                  top: TRACK_Y - size / 2,
                  width: size,
                  height: size,
                  opacity: born,
                  transform: `translateY(${(1 - born) * 24}px)`,
                  border: `2px solid ${isCurrent ? "#f8b030" : `rgba(${lerp(255, 24, lit)},${lerp(255, 168, lit)},${lerp(255, 168, lit)},${lerp(0.18, 0.9, lit)})`}`,
                  background: isCurrent
                    ? "linear-gradient(145deg,#f8b030,#e9921a)"
                    : `linear-gradient(145deg,rgba(24,168,168,${0.12 + 0.7 * lit}),rgba(11,125,137,${0.1 + 0.75 * lit}))`,
                  boxShadow: isCurrent
                    ? "0 18px 50px -8px rgba(248,176,48,.65)"
                    : `0 0 ${34 * wave}px rgba(248,176,48,${0.55 * wave})`,
                  color: isCurrent ? "#06242b" : "#fff",
                }}
              >
                <Icon size={isCurrent ? 46 : 40} strokeWidth={1.8} />
                {lit > 0.6 && !isCurrent && (
                  <span
                    className="absolute -top-2.5 -right-2.5 grid size-8 place-items-center rounded-full bg-sun-400 text-night-950"
                    style={{ transform: `scale(${easeOut(seg(lit, 0.6, 1))})` }}
                  >
                    <Check size={18} strokeWidth={3.2} />
                  </span>
                )}
              </div>
              <div
                className="absolute text-center text-[19px] leading-tight font-semibold"
                style={{
                  left: stopX(i) - 92,
                  width: 184,
                  top: TRACK_Y + STOP / 2 + 22,
                  opacity: born * (0.45 + 0.55 * lit),
                  color: isCurrent ? "#fff" : "rgba(231,247,246,.85)",
                }}
              >
                {s.label}
              </div>
            </div>
          );
        })}

        {/* the token: a glowing spark with a comet tail */}
        <div style={{ opacity: tokenAlpha }}>
          <div
            className="absolute rounded-full"
            style={{
              left: tokenX - 150,
              top: TRACK_Y - 6,
              width: 150,
              height: 12,
              opacity: speed,
              background: "linear-gradient(90deg,transparent,rgba(248,176,48,.85))",
              filter: "blur(3px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              left: tokenX - 15,
              top: TRACK_Y - 15,
              width: 30,
              height: 30,
              background: "radial-gradient(circle,#fff6d8 0 35%,#f8b030 70%)",
              boxShadow: "0 0 0 10px rgba(248,176,48,.22),0 0 46px 14px rgba(248,176,48,.6)",
            }}
          />
        </div>

        {/* the caption for each step */}
        {steps.map((s, i) => {
          const a = arrive(i) - 0.1;
          const b = i < n - 1 ? arrive(i + 1) - 0.25 : outroAt + 0.05;
          const e = env(t, a, b, 0.55, 0.4);
          if (e <= 0) return null;
          const lift = (1 - easeOut(seg(t, a, a + 0.7))) * 46 + easeInOut(seg(t, b - 0.4, b)) * -30;
          return (
            <div key={s.title} className="absolute inset-x-0" style={{ top: 150, opacity: e }}>
              <div
                className="absolute inset-x-0 text-center font-bold text-white/[0.06] select-none"
                style={{
                  top: -52,
                  fontSize: 250,
                  lineHeight: 1,
                  letterSpacing: "-0.06em",
                  transform: `translateY(${lift * 0.5}px)`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                className="relative mx-auto text-center"
                style={{ maxWidth: 940, transform: `translateY(${lift}px)` }}
              >
                <div className="text-[16px] font-semibold tracking-[0.32em] text-sun-400 uppercase">
                  Step {i + 1} of {n}
                </div>
                <div className="mt-4 text-[58px] leading-[1.05] font-bold tracking-[-0.035em] text-balance text-white">
                  {s.title}
                </div>
                <div
                  className="mx-auto mt-5 text-[26px] leading-snug text-balance text-white/70"
                  style={{ maxWidth: 800 }}
                >
                  {s.text}
                </div>
              </div>
            </div>
          );
        })}

        {/* outro: the promise, and the GroNiq mark */}
        {promise > 0 && (
          <div className="absolute inset-x-0 text-center" style={{ top: 150, opacity: promise }}>
            <div className="text-[16px] font-semibold tracking-[0.32em] text-sun-400 uppercase">{ind.name}</div>
            <div
              className="mx-auto mt-5 text-[54px] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-white"
              style={{ maxWidth: 960, transform: `translateY(${(1 - promise) * 26}px)` }}
            >
              {ind.line}
            </div>
            <div
              className="mt-9 inline-flex items-center gap-4"
              style={{ opacity: easeOut(seg(t, outroAt + 0.6, outroAt + 1.4)) }}
            >
              <img src="/brand/groniq-mark.webp" alt="" width={56} height={56} />
              <span className="text-[38px] font-bold tracking-[-0.03em] text-white">GroNiq</span>
              <span className="rounded-lg bg-sun-400 px-2.5 py-0.5 text-[22px] font-bold text-night-950">+AI</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** The opening: an icon drawn inside a ring, and the industry's name. */
function Intro({ t, name, icon, until }: { t: number; name: string; icon: keyof typeof icons; until: number }) {
  const Icon = icons[icon];
  const draw = easeInOut(seg(t, 0.15, 1.5));
  const e = env(t, 0.1, until, 0.6, 0.7);
  if (e <= 0) return null;
  const r = 66;
  const len = 2 * Math.PI * r;
  const out = easeInOut(seg(t, until - 0.7, until));
  return (
    <div
      className="absolute inset-x-0 text-center"
      style={{ top: 150, opacity: e, transform: `translateY(${-out * 40}px) scale(${1 - out * 0.1})` }}
    >
      <div className="relative mx-auto grid place-items-center" style={{ width: 170, height: 170 }}>
        <svg width={170} height={170} viewBox="0 0 170 170" className="absolute inset-0 -rotate-90">
          <circle cx={85} cy={85} r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={3} />
          <circle
            cx={85}
            cy={85}
            r={r}
            fill="none"
            stroke="#f8b030"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - draw)}
          />
        </svg>
        <div
          className="grid place-items-center rounded-full text-brand-200"
          style={{ width: 118, height: 118, background: "rgba(24,168,168,.18)" }}
        >
          <Icon size={58} strokeWidth={1.6} />
        </div>
      </div>
      <div
        className="mt-8 text-[16px] font-semibold tracking-[0.32em] text-sun-400 uppercase"
        style={{ opacity: easeOut(seg(t, 0.5, 1.1)) }}
      >
        How work moves in
      </div>
      <div
        className="text-gradient-night mx-auto mt-3 text-[68px] leading-[1.05] font-bold tracking-[-0.035em] text-balance"
        style={{
          maxWidth: 900,
          opacity: easeOut(seg(t, 0.7, 1.4)),
          transform: `translateY(${(1 - easeOut(seg(t, 0.7, 1.4))) * 30}px)`,
        }}
      >
        {name}
      </div>
    </div>
  );
}

export function IndustryFilm({ slug, className }: { slug: string; className?: string }) {
  const ind = industryBySlug(slug);
  const n = ind?.flow.length ?? 1;
  const { D, outroAt } = timing(n);
  const scenes = useMemo<Scene[]>(
    () => [
      {
        id: "industry",
        chapter: `How work moves in ${ind?.name ?? ""}`,
        duration: D * 1000,
        render: (p) => <IndustryScene slug={slug} t={p * D} />,
      },
    ],
    [slug, ind?.name, D],
  );
  if (!ind) return null;
  return (
    <Film
      id={`industry-${slug}`}
      title={`How work moves in ${ind.name}, a short film`}
      scenes={scenes}
      className={className}
      bare
      badge={false}
      poster={(outroAt + 1.8) * 1000}
    />
  );
}
