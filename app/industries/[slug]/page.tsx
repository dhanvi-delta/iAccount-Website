import { ArrowRight, Check, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { MotionBackground } from "@/components/sections/motion-background";
import { CtaBand, Proof } from "@/components/sections/blocks";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";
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
    <section className="relative overflow-hidden" aria-busy="true">
      <MotionBackground />
      <Container className="relative grid grid-cols-1 gap-12 py-10 md:py-16 lg:grid-cols-[1fr_0.95fr] lg:py-24">
        <div className="space-y-5">
          <div className="h-4 w-32 rounded bg-line" />
          <div className="h-14 w-4/5 rounded-xl bg-line" />
          <div className="h-24 w-full rounded-xl bg-line/70" />
        </div>
        <div className="h-[34rem] rounded-3xl bg-line/60" />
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
      <section className="relative overflow-hidden">
        <MotionBackground />
        <Container className="relative grid grid-cols-1 items-center gap-12 py-10 md:py-16 lg:grid-cols-[1fr_0.95fr] lg:py-24">
          <div>
            <Link href="/industries" className="text-sm font-medium text-brand-700 hover:underline">
              ← All industries
            </Link>
            <div className="mt-6 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <Eyebrow icon={icons[ind.icon]}>{ind.name}</Eyebrow>
            </div>
            <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-6xl">
              iAccount for <span className="text-gradient">{ind.name}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-600">{ind.intro}</p>
            <p className="mt-4 max-w-xl font-semibold text-ink-900">{ind.line}</p>
          </div>
          <Island>
            <DeltaIQChat variant="page" initialId={ask.id} />
          </Island>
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
            <SectionHeading align="left" eyebrow="With iAccount" title="What changes" />
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ind.solves.map((s) => (
                <li key={s.title} className="fold rounded-3xl border border-line bg-white p-5">
                  <Check className="size-5 text-leaf-600" aria-hidden />
                  <p className="mt-3 font-semibold text-ink-900">{s.title}</p>
                  <p className="mt-1 text-sm text-ink-600">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Proof" title="Trusted by Indian manufacturers and project businesses." />
          <div className="mt-12">
            <Proof />
          </div>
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
