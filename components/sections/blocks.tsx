import { ArrowRight, Check, MessageCircle, Phone, Plus, Quote, Sparkles } from "lucide-react";
import Link from "next/link";
import {
  ApprovalsMini,
  AppWindow,
  GstMini,
  InvoiceListMini,
  KpiGrid,
  MonthBarsMini,
  InsightMini,
  ReportCenterMini,
} from "@/components/product-ui/mocks";
import { OpenDeltaIQButton } from "@/components/layout/deltaiq-launcher";
import { DemoForm } from "@/components/sections/demo-form";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { MotionBackground } from "@/components/sections/motion-background";
import { Coin } from "@/components/ui/coin";
import { Container, Eyebrow, Keycap, SampleBadge, SectionHeading } from "@/components/ui/primitives";
import { JsonLd } from "@/components/json-ld";
import type { Faq, FaqGroup } from "@/content/faqs";
import { industries } from "@/content/industries";
import { exampleResults, site, stories } from "@/content/site";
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
          className="absolute -top-40 left-1/3 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(26_171_171/0.28),transparent)]"
        />
      )}
      <Container className="relative py-12 md:py-20">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} lead={lead} night={night} />
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}

/* ---------- Product tour bento ---------- */
export function ProductBento() {
  const tiles = [
    {
      id: "dashboard",
      title: "A dashboard that talks money",
      text: "Cash, receivables, payables, GST and profit, each card one click from its report.",
      ui: (
        <div className="space-y-2.5">
          <KpiGrid count={6} className="lg:grid-cols-2" />
          <InsightMini />
          <MonthBarsMini />
        </div>
      ),
      span: "lg:col-span-2 lg:row-span-2",
    },
    {
      id: "vouchers",
      title: "GST invoices that post themselves",
      text: "Bill-to, ship-to, e-way details, straight to the ledger.",
      ui: <InvoiceListMini />,
    },
    {
      id: "gst-tds",
      title: "Returns ready when you are",
      text: "GSTR-1, 3B, 2B matching and TDS from your books.",
      ui: <GstMini />,
    },
    {
      id: "reports",
      title: "160+ reports, plus yours",
      text: "Share as a link, schedule by mail, export to Excel or PDF.",
      ui: <ReportCenterMini />,
      span: "lg:col-span-2",
    },
    {
      id: "approvals",
      title: "Four approvals before payment",
      text: "Team Leader → Taxation → Account HOD → Treasury.",
      ui: <ApprovalsMini />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {tiles.map((t) => (
        <Link
          key={t.id}
          href={`/features#${t.id}`}
          className={cn(
            "fold group flex flex-col rounded-3xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_24px_50px_-30px_rgb(14_127_126/0.5)]",
            t.span,
          )}
        >
          <p className="text-lg font-semibold text-ink-900">{t.title}</p>
          <p className="mt-1 text-sm text-ink-600">{t.text}</p>
          <AppWindow title="iAccount" className="mt-4 flex-1" bodyClass="h-full">
            {t.ui}
          </AppWindow>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
            Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </Link>
      ))}
      <div className="flex flex-col gap-5 rounded-3xl border border-line bg-brand-50 p-6 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:flex lg:items-center lg:gap-10">
          <p className="text-lg font-semibold text-ink-900 lg:shrink-0">And the rest of the books</p>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-ink-700 sm:grid-cols-2 lg:mt-0 lg:flex lg:flex-wrap lg:gap-x-8">
            {[
              "Fixed assets: WIP to register",
              "Multi-company, branches, cost centres",
              "Ledger ageing, retention, deposits",
              "Audit log and ledger audit",
            ].map((x) => (
              <li key={x} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-leaf-600" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/features" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700">
          See all features <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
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
              className="fold group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:border-brand-200 hover:shadow-[0_20px_40px_-28px_rgb(14_127_126/0.5)]"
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

/* ---------- Illustrative stories + results (dummy data only) ---------- */
export function Proof() {
  const main = exampleResults[0];
  return (
    <div>
      <p className="mb-5 flex flex-wrap items-center gap-2 text-sm text-ink-600">
        <SampleBadge /> Illustrative examples. The roles and businesses are invented, and figures come from the dummy
        company used across this site.
      </p>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl bg-linear-to-br from-brand-600 to-brand-800 p-7 text-white lg:row-span-2">
          <div>
            <Eyebrow night className="border-white/20 bg-white/10 text-brand-100">
              Example result
            </Eyebrow>
            <p className="mt-6 text-6xl font-bold tracking-tight">6 → 3</p>
            <p className="mt-2 text-xl font-semibold">working days to close the month, with live GST reports</p>
          </div>
          <div className="mt-8 rounded-2xl bg-white/10 p-4 text-sm">
            <p className="text-brand-100/80">Before</p>
            <p className="font-medium">{main.before}</p>
            <p className="mt-3 text-brand-100/80">After</p>
            <p className="font-medium">{main.after}</p>
          </div>
        </div>
        {stories.map((t) => (
          <figure key={t.role} className="fold flex flex-col rounded-3xl border border-line bg-white p-6">
            <Quote className="size-7 text-brand-300" aria-hidden />
            <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-800">“{t.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                {t.initials}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink-900">{t.role}</span>
                <span className="block text-xs text-ink-500">{t.business} · illustrative</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 p-6">
          <p className="text-sm font-semibold text-ink-900">More examples</p>
          <ul className="mt-3 space-y-3">
            {exampleResults.slice(1).map((r) => (
              <li key={r.area} className="text-sm">
                <span className="font-medium text-ink-900">{r.area}</span>
                <span className="block text-ink-600">{r.after}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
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
              <nav aria-label="FAQ topics" className="mt-8">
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
            <div className="fold mt-8 rounded-3xl border border-line bg-brand-50/60 p-6">
              <p className="font-semibold text-ink-900">Still have a question?</p>
              <p className="mt-1 text-sm text-ink-600">Talk to the Delta team that builds and supports iAccount.</p>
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
                  <Sparkles className="size-4 text-leaf-600" aria-hidden /> Ask DeltaIQ (Alt+K)
                </OpenDeltaIQButton>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-10 lg:col-span-8">
          {groups.map((g, gi) => (
            <div key={g.label} id={slug(g.label)} className="scroll-mt-28">
              {groups.length > 1 && (
                <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-brand-700 uppercase">
                  {g.label}
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </h3>
              )}
              <FaqList faqs={g.faqs} openFirst={gi === 0} />
            </div>
          ))}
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
                night ? "text-mint-400" : "text-brand-600",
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
  lead = "Book a free demo. We'll show iAccount and DeltaIQ on a company like yours, in English, Hindi or Gujarati.",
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
          <Eyebrow night>Free demo</Eyebrow>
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
            <OpenDeltaIQButton className="inline-flex items-center gap-2 rounded-full border border-mint-400/40 px-4 py-2 font-semibold text-mint-300 hover:bg-mint-400/10">
              Try DeltaIQ{" "}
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
