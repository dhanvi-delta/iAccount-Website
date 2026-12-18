import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  FileDown,
  FileUp,
  GitCompareArrows,
  ReceiptText,
  ScrollText,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { gstCoverage, gstr2bOutcomes, gstr2bSteps } from "@/content/gst";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Home: GST & TDS. Explains GSTR-2B matching without sample figures: three steps, the four
 * places every supplier bill can land, and what else GroNiq covers for GST.
 */
const stepIcon: Record<(typeof gstr2bSteps)[number]["id"], LucideIcon> = {
  download: FileDown,
  upload: FileUp,
  match: GitCompareArrows,
};

const coverageIcon: Record<(typeof gstCoverage)[number]["id"], LucideIcon> = {
  returns: FileCheck2,
  eway: Truck,
  tds: ReceiptText,
  rcm: ScrollText,
  msme: Wallet,
};

const tone = {
  teal: { pill: "border-brand-200 bg-brand-50 text-brand-700", bar: "bg-brand-500", dot: "bg-brand-500" },
  amber: { pill: "border-amber-200 bg-amber-50 text-amber-800", bar: "bg-amber-400", dot: "bg-amber-400" },
  rose: { pill: "border-rose-200 bg-rose-50 text-rose-700", bar: "bg-rose-400", dot: "bg-rose-400" },
  violet: { pill: "border-violet-200 bg-violet-50 text-violet-700", bar: "bg-violet-400", dot: "bg-violet-400" },
} as const;

export function GstSection() {
  const clearTax = site.partners.find((p) => p.name === "ClearTax");
  return (
    <section className="relative overflow-hidden bg-surface py-12 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="GST & TDS"
          title={
            <>
              Upload GSTR-2B. <span className="text-gradient">GroNiq does the matching.</span>
            </>
          }
          lead="Know which supplier bills match, which differ and which are missing, before you claim a rupee of credit."
        />

        {/* 1 · Three steps */}
        <ol className="fold relative mt-12 grid grid-cols-1 gap-6 rounded-[2rem] border border-line bg-white p-5 shadow-[0_30px_70px_-40px_rgb(11_125_137/0.45)] md:grid-cols-3 md:gap-6 md:p-8">
          {/* The line the file travels along, between the three icons (tablets and up) */}
          <li
            aria-hidden
            className="pointer-events-none absolute top-[3.4rem] right-[16.7%] left-[16.7%] hidden h-0.5 md:block"
          >
            <span className="absolute inset-0 border-t-2 border-dashed border-brand-200" />
            <span className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 animate-travel rounded-full bg-accent-500 shadow-[0_0_0_4px_rgb(248_176_48/0.25)]" />
          </li>
          {gstr2bSteps.map((s, i) => {
            const Icon = stepIcon[s.id];
            const last = i === gstr2bSteps.length - 1;
            return (
              <li key={s.id} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span
                  className={cn(
                    "relative grid size-14 shrink-0 place-items-center rounded-2xl ring-8 ring-white",
                    last ? "bg-accent-500 text-white" : "bg-brand-600 text-white",
                  )}
                >
                  <Icon className="size-6" aria-hidden />
                  <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border border-line bg-white text-xs font-bold text-ink-700">
                    {i + 1}
                  </span>
                </span>
                <div className="md:mt-1">
                  <p className="text-lg font-semibold text-ink-900">{s.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* 2 · The four places a bill can land */}
        <div className="mt-10 text-center md:mt-16">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">
            Every supplier bill lands in one of four places
          </h3>
          <p className="mx-auto mt-3 hidden max-w-2xl text-pretty text-ink-600 md:block">
            You see what needs attention first, and what to do about it.
          </p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:gap-4 lg:grid-cols-4">
          {gstr2bOutcomes.map((o) => (
            <li
              key={o.id}
              className="relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-4 md:p-6"
            >
              <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1", tone[o.tone].bar)} />
              <span
                className={cn(
                  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold md:text-[13px]",
                  tone[o.tone].pill,
                )}
              >
                <span aria-hidden className={cn("size-1.5 rounded-full", tone[o.tone].dot)} />
                {o.label}
              </span>
              <p className="mt-3 text-[15px] leading-relaxed font-medium text-ink-900 md:mt-4">{o.meaning}</p>
              <div className="mt-auto hidden pt-4 md:block">
                <p className="flex min-h-[5.5rem] items-start gap-2 border-t border-line pt-4 text-sm leading-relaxed text-ink-600">
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                  <span>
                    <span className="font-semibold text-ink-900">Then: </span>
                    {o.action}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* 3 · The rest of GST and TDS */}
        <div className="mt-16 hidden md:block">
          <p className="text-center text-sm font-semibold tracking-[0.16em] text-ink-500 uppercase">
            And the rest of your GST and TDS
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {gstCoverage.map((c) => {
              const Icon = coverageIcon[c.id];
              return (
                <li key={c.id} className="rounded-3xl border border-line bg-white p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-4 font-semibold text-ink-900">{c.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{c.text}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/gst-tds">
              GST &amp; TDS in GroNiq <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/demo" variant="secondary">
              Book a live demo
            </ButtonLink>
          </div>
          {clearTax && (
            <p className="flex items-center gap-2 text-sm text-ink-500">
              <BadgeCheck className="size-4 text-brand-600" aria-hidden />
              {clearTax.name} is Delta&apos;s {clearTax.role}.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
