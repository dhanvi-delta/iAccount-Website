import { ArrowRight, Check, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Island } from "@/components/island";
import { LazyDemo } from "@/components/lazy-demo";
import { JsonLd } from "@/components/json-ld";
import { IndustryFlow } from "@/components/industry/industry-flow";
import { CtaBand } from "@/components/sections/blocks";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";
import { ButtonLink } from "@/components/ui/button";
import { ExpandOnPhones } from "@/components/ui/expand-on-phones";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { conversations } from "@/content/deltaiq";
import { industries, industryBySlug } from "@/content/industries";
import { icons } from "@/lib/icons";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) return {};
  return pageMeta({
    title: `Accounting software for ${ind.name}`,
    description: `${ind.intro} ${ind.line}`,
    path: `/industries/${ind.slug}`,
  });
}

/**
 * The URL param is read inside <Suspense>, so every industry link shares one
 * prefetched app shell (instant navigation in Next.js 16).
 */
export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <>
      <Suspense fallback={<IndustrySkeleton />}>
        <IndustryContent params={params} />
      </Suspense>
      <CtaBand source="industry" />
    </>
  );
}

function IndustrySkeleton() {
  return (
    <section className="relative overflow-hidden bg-night-950" aria-busy="true">
      <Container className="relative py-14 md:py-20">
        <div className="space-y-5">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="h-14 w-3/5 rounded-xl bg-white/10" />
          <div className="h-20 w-2/5 rounded-xl bg-white/6" />
        </div>
        <div className="mt-12 h-56 rounded-3xl bg-white/6" />
      </Container>
    </section>
  );
}

async function IndustryContent({ params }: Pick<PageProps<"/industries/[slug]">, "params">) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();
  const Icon = icons[ind.icon];
  const ask = conversations.find((c) => c.id === ind.ask) ?? conversations[0];
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      {/* Hero: the headline, then how work moves in this industry as an animated flow (IndustryFlow) */}
      <section className="relative overflow-hidden bg-night-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-48 left-1/3 size-[46rem] -translate-x-1/2 animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.3),transparent)]" />
          <div className="absolute top-32 -right-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_156_192/0.2),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          {/* The industry's own icon, huge and faint, inside a slowly turning ring */}
          <div className="absolute top-16 right-[6%] hidden size-72 place-items-center lg:grid">
            <div className="absolute inset-0 animate-orbit rounded-full border border-dashed border-white/12" />
            <div className="absolute inset-9 rounded-full border border-white/8" />
            <Icon className="size-28 text-brand-300/25" strokeWidth={1.1} />
          </div>
        </div>

        <Container className="relative pt-10 pb-14 md:pt-10 md:pb-16">
          <Link href="/industries" className="text-sm font-medium text-sun-300 hover:text-sun-400">
            ← All industries
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
              <Icon className="size-6" aria-hidden />
            </span>
            <Eyebrow night icon={icons[ind.icon]}>
              {ind.name}
            </Eyebrow>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
            GroNiq for <span className="text-gradient-night">{ind.name}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100/80">{ind.intro}</p>
          <p className="mt-4 max-w-2xl font-semibold text-white">{ind.line}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/demo" size="lg">
              Book a live demo <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/sample-demo" size="lg" variant="nightGhost" className="max-sm:hidden">
              Try sample demo
            </ButtonLink>
          </div>

          {/* The hero film: how work moves in this industry, a silent looping animation (IndustryFilm) */}
          <div className="relative mx-auto mt-12 md:mt-14">
            <div
              aria-hidden
              className="absolute -inset-x-8 -inset-y-6 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.36),transparent)] blur-2xl"
            />
            <div className="relative rounded-[1.7rem] bg-linear-to-b from-white/30 via-white/10 to-white/0 p-px shadow-[0_70px_140px_-50px_rgb(0_0_0/0.85)]">
              <LazyDemo
                name="industryFilm"
                props={{ slug: ind.slug }}
                placeholder="aspect-video rounded-[1.6rem] bg-night-950"
              />
            </div>
          </div>

          {/* Phones: the film is small, so the steps are listed in words underneath, opened on a tap */}
          <div className="mt-6 md:hidden">
            <ExpandOnPhones label="See the steps" night>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/4 p-5">
                <IndustryFlow steps={ind.flow} industry={ind.name} />
              </div>
            </ExpandOnPhones>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-12 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" eyebrow="Sound familiar?" title="What slows the accounts team down" />
            <ul className="mt-8 space-y-3">
              {ind.pains.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl border border-rose-100 bg-white p-4 text-ink-700">
                  <X className="mt-0.5 size-5 shrink-0 text-rose-500" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="With GroNiq" title="What changes" />
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ind.solves.map((s) => (
                <li key={s.title} className="fold rounded-3xl border border-line bg-white p-5">
                  <Check className="size-5 text-accent-600" aria-hidden />
                  <p className="mt-3 font-semibold text-ink-900">{s.title}</p>
                  <p className="mt-1 text-sm text-ink-600">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* The GroNiq AI chat: moved down from the hero. On phones it opens on a tap, to keep the page short. */}
      <section className="py-12 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Ask your books"
              title={
                <>
                  Then just <span className="text-gradient">ask.</span>
                </>
              }
              lead={`Type a question in English, Hindi or Gujarati and GroNiq AI answers from the books, with the report behind it. This one is a sample, showing the kind of question a ${ind.name} team asks.`}
            />
            <p className="mt-4 text-sm text-ink-500">
              Sample books of an invented company. Reads only, within your rights.
            </p>
          </div>
          <ExpandOnPhones label="Try asking GroNiq AI">
            <Island>
              <DeltaIQChat variant="page" initialId={ask.id} />
            </Island>
          </ExpandOnPhones>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <p className="text-sm font-semibold text-ink-500">Other industries</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/industries/${o.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-700 hover:border-brand-300 hover:text-brand-700"
                >
                  {o.name} <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ])}
      />
    </>
  );
}
