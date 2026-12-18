import { ArrowRight, CalendarClock, Check, FolderInput, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/**
 * Home: a short "Switch from Tally or Excel" section, placed high on the page,
 * that answers what gets moved, who does it and how long it takes, and links
 * to the full Switch to GroNiq page.
 * TODO (owner): once Delta confirms a typical timeline, put it in "How long it takes".
 */
const cards = [
  {
    icon: FolderInput,
    t: "What we move",
    items: [
      "Customer and supplier masters",
      "Chart of accounts and ledgers",
      "Opening balances",
      "Open (unpaid) bills",
    ],
    note: "The exact scope is agreed in the needs study.",
  },
  {
    icon: UsersRound,
    t: "Who does it",
    items: [
      "Delta's own engineers in Ahmedabad, not dealers",
      "Training for your team in English, Hindi or Gujarati",
      "Support after go-live from the same team",
    ],
  },
  {
    icon: CalendarClock,
    t: "How long it takes",
    phoneHidden: true,
    items: [
      "A written timeline after the needs study, based on your data and modules",
      "Keep Tally running until you're ready to switch",
    ],
  },
];

const steps = ["Needs study", "Data move", "Training", "Go live", "AMC support"];

export function SwitchSection() {
  return (
    <section id="switch" className="scroll-mt-24 py-12 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            align="left"
            eyebrow="Switch from Tally or Excel"
            title={
              <>
                Moving from Tally or Excel? <span className="text-gradient">We do the work.</span>
              </>
            }
            lead="Delta's own team moves your data, trains your people and stays with you after go-live. Your accountants' F-keys still work."
          />
          <div className="flex flex-wrap gap-3 lg:pb-2">
            <ButtonLink href="/switch-to-groniq">
              See how switching works <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/demo" variant="secondary">
              Book a live demo
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, t, items, note, phoneHidden }) => (
            <li
              key={t}
              className={cn(
                "fold flex-col rounded-3xl border border-line bg-white p-6",
                phoneHidden ? "hidden md:flex" : "flex",
              )}
            >
              <p className="flex items-center gap-3 text-lg font-semibold text-ink-900">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon className="size-5" aria-hidden />
                </span>
                {t}
              </p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {items.map((x) => (
                  <li key={x} className="flex gap-2.5 text-base text-ink-700">
                    <Check className="mt-1 size-4 shrink-0 text-accent-600" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              {note && <p className="mt-4 text-sm text-ink-500">{note}</p>}
            </li>
          ))}
        </ul>

        <ol
          className="mt-6 hidden flex-wrap items-center gap-2 text-sm font-medium text-ink-700 sm:flex"
          aria-label="Steps to go live"
        >
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-3.5 pl-1.5">
                <span className="grid size-6 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                {s}
              </span>
              {i < steps.length - 1 && <ArrowRight className="size-4 text-ink-300" aria-hidden />}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
