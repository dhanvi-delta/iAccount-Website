"use client";

import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  CircleDot,
  Loader2,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useActionState, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { useDeltaIQ } from "@/components/layout/deltaiq-launcher";
import { industries } from "@/content/industries";
import { plans } from "@/content/plans";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * "Find your GroNiq setup": four quick questions give a personal plan,
 * the modules to switch on, how Delta moves the data, and questions GroNiq AI
 * would answer. The visitor can then ask for a demo built around it.
 */

const SIZES = ["One company", "2 to 5 branches", "6 or more"] as const;
const CURRENT = ["Tally", "Excel", "Busy / Marg", "Another ERP", "Starting fresh"] as const;
const GOALS = [
  { id: "gst", label: "GST without stress" },
  { id: "close", label: "A faster month-end" },
  { id: "collections", label: "Get paid sooner" },
  { id: "control", label: "Control on payments" },
  { id: "stock", label: "Stock tied to the books" },
  { id: "ai", label: "Answers without reports" },
] as const;
type Goal = (typeof GOALS)[number]["id"];

const MODULES: Record<Goal, { name: string; why: string }> = {
  gst: { name: "GST & TDS", why: "GSTR-1, GSTR-3B, e-way bills and GSTR-2B matching before you claim credit." },
  close: {
    name: "Dashboard & Report Center",
    why: "A live trial balance, P&L and 160+ reports, so the close is a check, not a chase.",
  },
  collections: {
    name: "Receivables & ageing",
    why: "Past-due lists by customer and branch, ready for the morning call.",
  },
  control: { name: "Payment approvals", why: "Four levels of approval before money leaves, with a full audit trail." },
  stock: {
    name: "Delta Inventory + Gate",
    why: "Goods in, stock and purchase bills agree before they reach the ledger.",
  },
  ai: { name: "GroNiq AI", why: "Ask in English, Hindi or Gujarati and get the figure with its source report." },
};

const QUESTIONS: Record<Goal, string> = {
  gst: "Is mahine GST kitna bharna hai?",
  close: "What is our profit so far this year?",
  collections: "Which customers should we follow up for payment?",
  control: "How much do we owe suppliers?",
  stock: "Who did we buy the most from this month?",
  ai: "Compare this quarter with last quarter sales",
};

const MOVE: Record<(typeof CURRENT)[number], string> = {
  Tally:
    "Delta moves your masters, ledgers, opening balances and open bills from Tally. The F-keys your team knows still work.",
  Excel: "Delta imports your Excel masters and opening balances, so you start with clean books, not a blank screen.",
  "Busy / Marg":
    "Delta moves your masters, ledgers and open bills from Busy or Marg, and trains your team on the new screens.",
  "Another ERP":
    "Delta maps your current chart of accounts and moves the data across, then runs both side by side until you're sure.",
  "Starting fresh":
    "Delta sets up your chart of accounts, GST registrations and branches with you, ready for the first voucher.",
};

const OPS_INDUSTRIES = ["manufacturing-engineering", "pump-industry", "trading-distribution"];
const ERP_INDUSTRIES = ["manufacturing-engineering", "pump-industry", "construction-epc"];

function recommend(industry: string | null, size: (typeof SIZES)[number] | null, goals: Goal[]) {
  if (industry && ERP_INDUSTRIES.includes(industry) && size === "6 or more") return plans[2];
  if (goals.includes("stock") || (industry && OPS_INDUSTRIES.includes(industry) && size && size !== "One company")) {
    return plans[1];
  }
  return plans[0];
}

const initial: LeadState = { ok: false };

export function PlanFinder() {
  const { open } = useDeltaIQ();
  const [industry, setIndustry] = useState<string | null>(null);
  const [size, setSize] = useState<(typeof SIZES)[number] | null>(null);
  const [current, setCurrent] = useState<(typeof CURRENT)[number] | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [state, action, pending] = useActionState(submitLead, initial);

  const answered = [industry, size, current, goals.length ? 1 : null].filter(Boolean).length;
  const done = answered === 4;
  const plan = recommend(industry, size, goals);
  const ind = industries.find((i) => i.slug === industry);
  const industryName = ind?.name ?? (industry === "other" ? "Other business" : null);
  const picked: Goal[] = goals.length ? goals : ["gst", "close", "ai"];
  const modules = [
    ...picked.map((g) => MODULES[g]),
    ...(size && size !== "One company"
      ? [{ name: "Companies, branches & cost centres", why: "Each branch on its own, the group in one view." }]
      : []),
  ];
  const questions = [
    ...picked.slice(0, 2).map((g) => QUESTIONS[g]),
    size && size !== "One company" ? "Which branch has the most past due?" : "How much is in the bank today?",
  ];
  const summary = [
    `Plan finder: ${plan.name}`,
    industryName && `Business: ${industryName}`,
    size && `Size: ${size}`,
    current && `Today: ${current}`,
    goals.length && `Priorities: ${goals.map((g) => GOALS.find((x) => x.id === g)!.label).join(", ")}`,
  ]
    .filter(Boolean)
    .join(" · ");
  const whatsapp = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello Delta Infosoft, I'd like a demo of GroNiq. ${summary}`)}`;

  const toggleGoal = (g: Goal) => setGoals((xs) => (xs.includes(g) ? xs.filter((x) => x !== g) : [...xs, g]));
  const reset = () => {
    setIndustry(null);
    setSize(null);
    setCurrent(null);
    setGoals([]);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.05fr]">
      {/* Questions */}
      <div className="flex flex-col rounded-3xl border border-line bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink-900">
            {done ? "All set. Your setup is ready." : `Question ${Math.min(answered + 1, 4)} of 4`}
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-brand-700"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Start again
          </button>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden>
          <div
            className="h-full rounded-full bg-linear-to-r from-brand-500 to-accent-500 transition-all duration-500"
            style={{ width: `${(answered / 4) * 100}%` }}
          />
        </div>

        <Group n={1} title="What does your business do?">
          {industries.map((i) => (
            <Chip key={i.slug} on={industry === i.slug} onClick={() => setIndustry(i.slug)}>
              {i.name}
            </Chip>
          ))}
          <Chip on={industry === "other"} onClick={() => setIndustry("other")}>
            Something else
          </Chip>
        </Group>
        <Group n={2} title="How big are your books?">
          {SIZES.map((s) => (
            <Chip key={s} on={size === s} onClick={() => setSize(s)}>
              {s}
            </Chip>
          ))}
        </Group>
        <Group n={3} title="What do you use today?">
          {CURRENT.map((c) => (
            <Chip key={c} on={current === c} onClick={() => setCurrent(c)}>
              {c}
            </Chip>
          ))}
        </Group>
        <Group n={4} title="What matters most? Pick any.">
          {GOALS.map((g) => (
            <Chip key={g.id} on={goals.includes(g.id)} onClick={() => toggleGoal(g.id)} multi>
              {g.label}
            </Chip>
          ))}
        </Group>

        <div className="mt-auto pt-7">
          <div className="rounded-2xl bg-surface p-4">
            <p className="text-sm font-semibold text-ink-900">What happens next</p>
            <ol className="mt-2.5 space-y-2 text-sm text-ink-600">
              {[
                "We call you to fix a time that suits you.",
                "You see GroNiq and its AI on a business like yours.",
                "You get a clear quote for only the modules you need.",
              ].map((x, i) => (
                <li key={x} className="flex gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-100 text-[11px] font-bold text-accent-800">
                    {i + 1}
                  </span>
                  {x}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Result */}
      <div
        className="relative overflow-hidden rounded-3xl bg-night-900 p-5 text-white sm:p-7"
        aria-live="polite"
        aria-label="Your recommended GroNiq setup"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.35),transparent)]"
        />
        <p className="relative text-xs font-semibold tracking-[0.16em] text-sun-300 uppercase">
          {done ? "Your GroNiq setup" : "Your setup so far"}
        </p>
        <div className="relative mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{plan.name}</p>
            <p className="mt-1 max-w-md text-sm text-brand-100/75">{plan.for}</p>
          </div>
          {industryName && (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-100">
              {industryName}
            </span>
          )}
        </div>

        <ul className="relative mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {modules.map((mod) => (
            <li key={mod.name} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Check className="size-4 shrink-0 text-sun-400" aria-hidden /> {mod.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-100/70">{mod.why}</p>
            </li>
          ))}
        </ul>

        {current && (
          <p className="relative mt-4 flex gap-2 rounded-2xl bg-white/[0.06] p-3 text-sm text-brand-100/85 ring-1 ring-white/10">
            <BadgeCheck className="mt-0.5 size-4 shrink-0 text-sun-400" aria-hidden />
            {MOVE[current]}
          </p>
        )}

        <div className="relative mt-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-sun-300 uppercase">
            Ask GroNiq AI what it would tell you
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {questions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => open(q)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-left text-xs font-medium text-white hover:bg-white/10"
              >
                <Sparkles className="size-3.5 text-sun-400" aria-hidden /> {q}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-brand-100/55">Answers come from the demo company&apos;s dummy books.</p>
        </div>

        {/* Lead */}
        <div className="relative mt-6 rounded-2xl bg-white p-4 text-ink-900 sm:p-5">
          {state.ok ? (
            <div role="status" className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <p className="font-semibold">Request received</p>
                <p className="mt-0.5 text-sm text-ink-600">
                  {state.message} We&apos;ll bring the {plan.name} setup you chose.
                </p>
              </div>
            </div>
          ) : (
            <form action={action} noValidate>
              <p className="font-semibold">Book a live demo built around this setup</p>
              <p className="mt-0.5 text-sm text-ink-600">
                Free, on a business like yours, in English, Hindi or Gujarati. We call you to fix a time.
              </p>
              <input type="hidden" name="source" value="plan-finder" />
              <input type="hidden" name="industry" value={industryName ?? ""} />
              <input type="hidden" name="teamSize" value={size ?? ""} />
              <input type="hidden" name="currentSoftware" value={current ?? ""} />
              <input type="hidden" name="message" value={summary} />
              <div aria-hidden className="absolute -left-[9999px]">
                <label>
                  Leave empty <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <MiniField name="name" label="Your name" autoComplete="name" error={state.errors?.name} />
                <MiniField
                  name="phone"
                  label="Phone / WhatsApp"
                  type="tel"
                  autoComplete="tel"
                  error={state.errors?.phone}
                />
                <MiniField name="company" label="Company" autoComplete="organization" error={state.errors?.company} />
              </div>
              {state.message && !state.ok && !state.errors && (
                <p className="mt-2 text-sm text-rose-600" role="alert">
                  {state.message}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-brand-600 to-ocean-600 px-5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-70"
                >
                  {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                  Book my live demo <ArrowRight className="size-4" aria-hidden />
                </button>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  <MessageCircle className="size-4" aria-hidden /> or send it on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Group({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-6">
      <legend className="flex items-center gap-2 text-sm font-semibold text-ink-900">
        <span className="grid size-6 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
          {n}
        </span>
        {title}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({
  on,
  onClick,
  multi,
  children,
}: {
  on: boolean;
  onClick: () => void;
  multi?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
        on
          ? "border-brand-500 bg-brand-50 text-brand-800 shadow-[0_0_0_3px_rgb(24_168_168/0.12)]"
          : "border-line bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700",
      )}
    >
      {on ? (
        <Check className="size-3.5" aria-hidden />
      ) : multi ? (
        <CircleDot className="size-3.5 text-ink-400" aria-hidden />
      ) : null}
      {children}
    </button>
  );
}

function MiniField({
  name,
  label,
  type = "text",
  autoComplete,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
}) {
  const id = `pf-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-ink-600">
        {label} <span className="text-rose-600">*</span>
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(
          "mt-1 h-10 w-full rounded-xl border bg-white px-3 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
          error ? "border-rose-400" : "border-line",
        )}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}
