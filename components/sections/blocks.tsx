import { ArrowRight, MessageCircle, Phone, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { OpenDeltaIQButton } from "@/components/layout/deltaiq-launcher";
import { DemoForm } from "@/components/sections/demo-form";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { MotionBackground } from "@/components/sections/motion-background";
import { Coin } from "@/components/ui/coin";
import { ExpandOnPhones } from "@/components/ui/expand-on-phones";
import { Container, Eyebrow, Keycap, SectionHeading } from "@/components/ui/primitives";
import { JsonLd } from "@/components/json-ld";
import type { Faq, FaqGroup } from "@/content/faqs";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";
import { faqLd } from "@/lib/seo";

/* ---------- Inner page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  night,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  children?: React.ReactNode;
  night?: boolean;
}) {
  return (
    <section className={cn("relative overflow-hidden", night ? "dot-grid bg-night-900 text-white" : "bg-white")}>
      {!night && <MotionBackground />}
      {night && (
        <div
          aria-hidden
          className="absolute -top-40 left-1/3 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.28),transparent)]"
        />
      )}
      <Container className="relative py-12 md:py-20">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} lead={lead} night={night} />
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}

/* ---------- Industries ---------- */
export function IndustriesGrid() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((i) => {
        const Icon = icons[i.icon];
        return (
          <li key={i.slug}>
            <Link
              href={`/industries/${i.slug}`}
              className="fold group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:border-brand-200 hover:shadow-[0_20px_40px_-28px_rgb(11_125_137/0.5)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <p className="mt-5 text-lg font-semibold text-ink-900">{i.name}</p>
              <p className="mt-1.5 flex-1 text-sm text-ink-600">{i.line}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                See how it fits <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- Implementation ---------- */
export function GoLiveSteps() {
  const steps = [
    {
      t: "Needs assessment",
      d: "We study how your accounts team works today, and what reports your management needs.",
    },
    {
      t: "Data migration",
      d: "Masters, ledgers, opening balances and open bills, moved from Tally, Excel or old software.",
    },
    { t: "Integration", d: "Connect Inventory, Gate, CRM or third-party tools like ClearTax, Tally and WhatsApp." },
    { t: "Training", d: "Hands-on, by department, in English, Hindi or Gujarati." },
    { t: "AMC support", d: "Direct support from the engineers who configured your system. No middlemen." },
  ];
  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.t} className="fold relative rounded-3xl border border-line bg-white p-5">
          <Coin size="md">{i + 1}</Coin>
          <p className="mt-3 font-semibold text-ink-900">{s.t}</p>
          <p className="mt-1.5 text-sm text-ink-600">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- FAQ ---------- */
/**
 * FAQ section: sticky heading, topic list and a contact card on the left,
 * grouped questions on the right. Adds FAQPage JSON-LD.
 */
export function FaqSection({
  eyebrow = "FAQ",
  title = "Questions, answered.",
  lead,
  groups,
  className,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  lead?: React.ReactNode;
  groups: FaqGroup[];
  className?: string;
}) {
  const slug = (label: string) => "faq-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const count = groups.reduce((n, g) => n + g.faqs.length, 0);
  return (
    <section id="faq" className={cn("py-12 md:py-20", className)}>
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading align="left" eyebrow={eyebrow} title={title} lead={lead} />
            {groups.length > 1 && (
              <nav aria-label="FAQ topics" className="mt-8 max-md:hidden">
                <ul className="space-y-1 border-l-2 border-line">
                  {groups.map((g) => (
                    <li key={g.label}>
                      <a
                        href={`#${slug(g.label)}`}
                        className="-ml-0.5 flex items-center justify-between border-l-2 border-transparent py-2 pr-2 pl-4 text-sm font-semibold text-ink-700 hover:border-brand-500 hover:text-brand-700"
                      >
                        {g.label}
                        <span className="tabular rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-ink-500">
                          {g.faqs.length}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="fold mt-8 rounded-3xl border border-line bg-brand-50/60 p-6 max-md:hidden">
              <p className="font-semibold text-ink-900">Still have a question?</p>
              <p className="mt-1 text-sm text-ink-600">Talk to the Delta team that builds and supports GroNiq.</p>
              <div className="mt-4 grid gap-2">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-ink-900 hover:text-brand-700"
                >
                  <Phone className="size-4 text-brand-600" aria-hidden /> Call {site.phone}
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-ink-900 hover:text-brand-700"
                >
                  <MessageCircle className="size-4 text-brand-600" aria-hidden /> WhatsApp us
                </a>
                <OpenDeltaIQButton className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-left text-sm font-semibold text-ink-900 hover:text-brand-700">
                  <Sparkles className="size-4 text-accent-600" aria-hidden /> Ask GroNiq AI (Alt+K)
                </OpenDeltaIQButton>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-10 lg:col-span-8">
          {groups.map((g, gi) => {
            const group = (
              <div id={slug(g.label)} className="scroll-mt-28">
                {groups.length > 1 && (
                  <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-brand-700 uppercase">
                    {g.label}
                    <span className="h-px flex-1 bg-line" aria-hidden />
                  </h3>
                )}
                <FaqList faqs={g.faqs} openFirst={gi === 0} />
              </div>
            );
            // Phones: the first topic shows, the others open on tap (everything stays in the page).
            return gi === 0 ? (
              <div key={g.label}>{group}</div>
            ) : (
              <div key={g.label}>
                <ExpandOnPhones label={`${g.label} questions (${g.faqs.length})`} openOnHash={slug(g.label)}>
                  {group}
                </ExpandOnPhones>
              </div>
            );
          })}
          <p className="text-sm text-ink-500">{count} answers</p>
        </div>
      </Container>
      <JsonLd data={faqLd(groups.flatMap((g) => g.faqs))} />
    </section>
  );
}

export function FaqList({ faqs, night, openFirst }: { faqs: Faq[]; night?: boolean; openFirst?: boolean }) {
  return (
    <div
      className={cn(
        "divide-y rounded-3xl border",
        night ? "divide-white/10 border-white/10" : "divide-line border-line bg-white",
      )}
    >
      {faqs.map((f, i) => (
        <details
          key={f.q}
          open={openFirst && i === 0}
          className="group px-6 py-1 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left">
            <span className={cn("font-semibold", night ? "text-white" : "text-ink-900")}>{f.q}</span>
            <Plus
              className={cn(
                "size-5 shrink-0 transition-transform group-open:rotate-45",
                night ? "text-sun-400" : "text-brand-600",
              )}
              aria-hidden
            />
          </summary>
          <p className={cn("pb-5 text-[15px] leading-relaxed", night ? "text-brand-100/80" : "text-ink-600")}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- Final CTA (Intelligence mode) ---------- */
export function CtaBand({
  title = "See your own numbers answer back.",
  lead = "Book a live demo. We'll show GroNiq and its AI on a company like yours, in English, Hindi or Gujarati.",
  source = "cta-band",
}: {
  title?: string;
  lead?: string;
  source?: string;
}) {
  return (
    <IntelligencePanel>
      <Container className="grid grid-cols-1 gap-10 py-12 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-16">
        <div>
          <Eyebrow night>Live demo</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl">
            {title.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="text-gradient-night">{title.split(" ").slice(-2).join(" ")}</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-brand-100/80">{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a
              href={site.phoneHref}
              className="rounded-full border border-white/20 px-4 py-2 font-semibold text-white hover:bg-white/10"
            >
              Call {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 font-semibold text-white hover:bg-white/10"
            >
              WhatsApp {site.whatsapp}
            </a>
            <OpenDeltaIQButton className="inline-flex items-center gap-2 rounded-full border border-sun-400/40 px-4 py-2 font-semibold text-sun-300 hover:bg-sun-400/10">
              Try GroNiq AI{" "}
              <Keycap size="sm" className="border-white/20 border-b-white/30 bg-white/10 text-white">
                Alt+K
              </Keycap>
            </OpenDeltaIQButton>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-night-950/60 p-6 backdrop-blur sm:p-8">
          <DemoForm night source={source} />
        </div>
      </Container>
    </IntelligencePanel>
  );
}
