import {
  BadgeIndianRupee,
  Check,
  GitBranch,
  HandCoins,
  Landmark,
  PackageSearch,
  PiggyBank,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  UserRound,
  Wallet,
} from "lucide-react";
import { Coin } from "@/components/ui/coin";
import { Mark } from "@/components/ui/logo";
import { Keycap } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/* ---------- Books by GroNiq + AI = Answers ---------- */
const parts = [
  {
    kicker: "The books",
    name: "GroNiq",
    lines: ["GST-ready vouchers and invoices", "19 modules, 160+ reports", "Approvals, rights and audit log"],
    tilt: "lg:-rotate-3",
    art: <Mark className="h-14 w-auto" sizes="56px" />,
  },
  {
    kicker: "The AI",
    name: "GroNiq AI",
    lines: ["Reads those same reports", "Typed or spoken questions", "Read-only, within your rights"],
    tilt: "lg:translate-y-4",
    art: (
      <span className="grid size-14 place-items-center rounded-2xl bg-accent-600 text-white shadow-lg">
        <Sparkles className="size-7" aria-hidden />
      </span>
    ),
  },
  {
    kicker: "The answer",
    name: "You, in control",
    lines: ["The figure, in plain words", "A chart and a table", "A link to the source report"],
    tilt: "lg:rotate-3",
    art: (
      <span className="coin size-14">
        <UserRound className="size-7" aria-hidden />
      </span>
    ),
  },
];

export function AiEquation() {
  return (
    <div>
      <ol className="grid grid-cols-1 items-center gap-3 sm:gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-3">
        {parts.map((p, i) => (
          <li key={p.name} className="contents">
            <div
              className={cn(
                "fold rounded-[2rem] border border-line bg-white p-5 shadow-[0_24px_60px_-34px_rgb(11_125_137/0.55)] transition-transform duration-500 hover:rotate-0 sm:p-7",
                p.tilt,
                i === 1 && "border-accent-200 bg-linear-to-b from-accent-50 to-white",
              )}
            >
              {/* Phones: icon beside the title. Larger screens: icon above. */}
              <div className="flex items-center gap-4 sm:block">
                <span className="shrink-0">{p.art}</span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-ink-500 uppercase sm:mt-5">
                    {p.kicker}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-ink-900">
                    {p.name}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {p.lines.map((l) => (
                  <li key={l} className="flex gap-2 text-sm text-ink-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-600" aria-hidden /> {l}
                  </li>
                ))}
              </ul>
            </div>
            {i < parts.length - 1 && (
              <span className="flex justify-center" aria-hidden>
                <Coin size="lg">{i === 0 ? "+" : "="}</Coin>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-ink-600">
        No new software to learn. GroNiq AI lives inside GroNiq: press
        <Keycap size="sm">Alt</Keycap>+<Keycap size="sm">K</Keycap> on any screen.
      </p>
    </div>
  );
}

/* ---------- What you can ask about ---------- */
const topics = [
  {
    icon: HandCoins,
    t: "Money owed to you",
    q: "Which customers owe us the most?",
    from: "Ledger Ageing, Customer Bills & Receipts",
  },
  {
    icon: Wallet,
    t: "What you owe",
    q: "Which suppliers do we owe the most?",
    from: "Ledger Ageing, Payment Cycle, MSME Payments",
  },
  { icon: TrendingUp, t: "Sales", q: "How are sales trending month by month?", from: "Sales Register, Profit & Loss" },
  { icon: ShoppingCart, t: "Purchases", q: "Top 10 vendors by purchase this month", from: "Purchase Register" },
  { icon: PiggyBank, t: "Cash & bank", q: "What is our bank balance?", from: "Cash Book, Bank Book, Cash Flow" },
  { icon: BadgeIndianRupee, t: "Profit", q: "What is our profit so far this year?", from: "Profit & Loss, Insights" },
  { icon: Landmark, t: "GST", q: "What is our GST position this month?", from: "GSTR-1, GSTR-3B, GSTR-2B" },
  { icon: GitBranch, t: "Branches", q: "Which branch has the most overdue?", from: "Ledger Ageing, all branches" },
  { icon: PackageSearch, t: "Stock", q: "Tell me the total stock available", from: "Delta Inventory, if you use it" },
];

export function AiTopics({ night }: { night?: boolean }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map(({ icon: Icon, t, q, from }) => (
        <li
          key={t}
          className={cn(
            "fold flex gap-4 rounded-3xl border p-5",
            night ? "border-white/10 bg-white/[0.04]" : "border-line bg-white",
          )}
        >
          <span className="coin size-11 shrink-0">
            <Icon className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className={cn("block font-semibold", night ? "text-white" : "text-ink-900")}>{t}</span>
            <span
              className={cn(
                "mt-1.5 block rounded-xl rounded-br-sm px-3 py-1.5 text-sm",
                night ? "bg-white/10 text-brand-50" : "bg-brand-50 text-ink-800",
              )}
            >
              “{q}”
            </span>
            <span className={cn("mt-1.5 block text-xs", night ? "text-brand-100/70" : "text-ink-500")}>
              From: {from}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
