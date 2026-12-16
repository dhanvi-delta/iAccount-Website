import { ArrowUpRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { gstNov, L, monthlySales, topCustomers, totals } from "@/content/demo-data";
import { cn } from "@/lib/cn";

/**
 * The hero visual, drawn from the GroNiq mark: the shield (trust) draws
 * itself, the orange check (books that are right) ticks, and the growth arrow
 * sweeps up. Proof cards with figures from the dummy books float around it.
 * Pure SVG and CSS, so it renders on the server and costs no JavaScript.
 */

const fmt = new Intl.NumberFormat("en-IN");
const growth = Math.round((monthlySales[monthlySales.length - 1] / monthlySales[0] - 1) * 100);
const late = topCustomers.filter((c) => c.overdue > 0).length;
const maxSale = Math.max(...monthlySales);

export function GrowthShield({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[34rem]", className)}>
      {/* Glow and orbit rings */}
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.35),rgb(36_156_192/0.12)_60%,transparent)]"
      />
      <div
        aria-hidden
        className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(248_176_48/0.16),transparent)]"
      />
      <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full animate-orbit">
        <circle
          cx="200"
          cy="200"
          r="186"
          fill="none"
          stroke="rgb(167 227 224 / 0.16)"
          strokeWidth="1"
          strokeDasharray="2 9"
        />
        <circle cx="200" cy="14" r="4" fill="#f8b030" />
        <circle cx="386" cy="200" r="3" fill="#3dbab8" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="absolute inset-[6%] h-[88%] w-[88%] animate-orbit [animation-direction:reverse] [animation-duration:70s]"
      >
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgb(167 227 224 / 0.12)" strokeWidth="1" />
        <circle cx="50" cy="200" r="3.5" fill="#249cc0" />
      </svg>

      {/* The mark, drawn */}
      <svg
        role="img"
        aria-label="A shield with a check and a rising arrow, the GroNiq mark"
        viewBox="0 0 400 400"
        className="absolute inset-[16%] h-[68%] w-[68%] drop-shadow-[0_24px_40px_rgb(4_34_43/0.6)]"
      >
        <defs>
          <linearGradient id="gs-shield" x1="0.1" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#249cc0" />
            <stop offset="0.45" stopColor="#18a8a8" />
            <stop offset="1" stopColor="#0b7d89" />
          </linearGradient>
          <linearGradient id="gs-arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#18a8a8" />
            <stop offset="1" stopColor="#0b7d89" />
          </linearGradient>
          <linearGradient id="gs-check" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" />
            <stop offset="0.55" stopColor="#f8b030" />
            <stop offset="1" stopColor="#f29a12" />
          </linearGradient>
        </defs>
        <path
          d="M322 72 C 252 44, 150 46, 80 78 C 70 192, 104 300, 196 352"
          fill="none"
          stroke="url(#gs-shield)"
          strokeWidth="26"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
          className="animate-draw"
          style={{ animationDelay: "0.2s", animationDuration: "1.1s" }}
        />
        <path
          d="M150 344 C 238 330, 312 250, 340 104"
          fill="none"
          stroke="url(#gs-arrow)"
          strokeWidth="24"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
          className="animate-draw"
          style={{ animationDelay: "0.95s", animationDuration: "0.9s" }}
        />
        <path
          d="M351 46 L 378 112 L 312 100 Z"
          fill="#0b7d89"
          stroke="#0b7d89"
          strokeWidth="8"
          strokeLinejoin="round"
          className="animate-pop-in [transform-box:fill-box] [transform-origin:50%_60%]"
          style={{ animationDelay: "1.75s" }}
        />
        <path
          d="M146 198 L 186 238 L 264 150"
          fill="none"
          stroke="url(#gs-check)"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
          className="animate-draw"
          style={{ animationDelay: "1.45s", animationDuration: "0.6s" }}
        />
      </svg>

      {/* Proof cards: figures from the dummy books */}
      <ProofCard className="top-[6%] -left-[2%] hidden sm:block" delay={2} float="0s">
        <Badge tone="accent">
          <Check className="size-4" strokeWidth={3} aria-hidden />
        </Badge>
        <span>
          <span className="block text-[13px] font-semibold text-ink-900">GSTR-3B ready</span>
          <span className="tabular block text-[12px] text-ink-600">₹{fmt.format(gstNov.net)} to pay · Nov</span>
        </span>
      </ProofCard>

      <ProofCard className="top-[2%] right-0 sm:-right-[3%]" delay={2.3} float="1.4s">
        <span className="block">
          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-900">
            Sales <span className="text-brand-700">+{growth}%</span>
            <ArrowUpRight className="size-4 text-brand-600" aria-hidden />
          </span>
          <span className="mt-1.5 flex h-7 items-end gap-[3px]" aria-hidden>
            {monthlySales.map((v, i) => (
              <span
                key={i}
                className={cn("w-2 rounded-sm", i === monthlySales.length - 1 ? "bg-accent-400" : "bg-brand-300")}
                style={{ height: `${(v / maxSale) * 100}%` }}
              />
            ))}
          </span>
          <span className="mt-1 block text-[11px] text-ink-500">April to November</span>
        </span>
      </ProofCard>

      <ProofCard className="top-[60%] -left-[4%] hidden sm:block" delay={2.6} float="0.7s">
        <Badge tone="brand">
          <ShieldCheck className="size-4" aria-hidden />
        </Badge>
        <span>
          <span className="block text-[13px] font-semibold text-ink-900">Books tally</span>
          <span className="block text-[12px] text-ink-600">Debit = Credit, every entry</span>
        </span>
      </ProofCard>

      <ProofCard className="right-0 bottom-[3%] max-w-[17rem] sm:-right-[2%]" delay={2.9} float="2s">
        <Badge tone="accent">
          <Sparkles className="size-4" aria-hidden />
        </Badge>
        <span>
          <span className="block text-[11px] font-semibold tracking-wide text-accent-700 uppercase">GroNiq AI</span>
          <span className="block text-[12px] text-ink-600">&ldquo;Which customers owe us?&rdquo;</span>
          <span className="tabular block text-[13px] font-semibold text-ink-900">
            {late} customers · ₹{(totals.overdue / L).toFixed(2)} L past due
          </span>
        </span>
      </ProofCard>
    </div>
  );
}

function ProofCard({
  className,
  delay,
  float,
  children,
}: {
  className?: string;
  delay: number;
  float: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("absolute z-10", className)}>
      <div className="animate-float" style={{ animationDelay: float }}>
        <div
          className="flex animate-rise-in items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 px-3 py-2.5 shadow-[0_18px_40px_-16px_rgb(4_34_43/0.7)] backdrop-blur"
          style={{ animationDelay: `${delay}s` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Badge({ tone, children }: { tone: "accent" | "brand"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-xl",
        tone === "accent" ? "bg-accent-400 text-night-950" : "bg-brand-600 text-white",
      )}
    >
      {children}
    </span>
  );
}
