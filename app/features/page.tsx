import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { LazyDemo } from "@/components/lazy-demo";
import {
  ApprovalsMini,
  AppWindow,
  GstMini,
  InvoiceListMini,
  KpiGrid,
  MonthBarsMini,
  ReportCenterMini,
} from "@/components/product-ui/mocks";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { KeyboardPlayground } from "@/components/signature/keyboard-playground";
import { Container, Keycap, SectionHeading } from "@/components/ui/primitives";
import { featureGroups } from "@/content/features";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Features: GST accounting, reports, approvals and AI",
  description:
    "Every GroNiq module: dashboard and insights, GST invoices and vouchers, GSTR-1/3B/2B, TDS, 160+ reports, 4-level approvals, fixed assets, multi-company and GroNiq AI.",
  path: "/features",
});

const day = [
  {
    time: "09:30",
    t: "Open the dashboard",
    d: "Cash, receivables and GST position, plus “Needs attention” for anything off.",
  },
  { time: "11:00", t: "Match GSTR-2B", d: "Upload the portal file. Mismatches show up before credit is claimed." },
  { time: "15:00", t: "Clear approvals", d: "Payment requisitions move from Taxation to Account HOD to Treasury." },
  {
    time: "18:30",
    t: "Owner asks GroNiq AI",
    d: "“What is current outstanding?” Answered with a table and the report link.",
  },
];

function Visual({ id }: { id: string }) {
  switch (id) {
    case "dashboard":
      return (
        <div className="space-y-2.5">
          <KpiGrid count={4} className="lg:grid-cols-2" />
          <MonthBarsMini />
        </div>
      );
    case "vouchers":
      return <InvoiceListMini />;
    case "gst-tds":
      return <GstMini />;
    case "reports":
      return <ReportCenterMini />;
    case "approvals":
      return <ApprovalsMini />;
    default:
      return <KpiGrid count={4} className="lg:grid-cols-2" />;
  }
}

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={
          <>
            The complete accounts office. <span className="text-gradient">One login.</span>
          </>
        }
        lead="19 modules for Indian businesses, from the first voucher to the board-meeting dashboard, with GroNiq AI one keystroke away."
      >
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
          {featureGroups.map((f) => (
            <li key={f.id}>
              <a
                href={`#${f.id}`}
                className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-700 hover:border-brand-300 hover:text-brand-700"
              >
                {f.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* A day with GroNiq */}
      <section className="bg-surface py-10 md:py-16">
        <Container>
          <p className="text-center text-xs font-semibold tracking-[0.18em] text-ink-500 uppercase">
            A day with GroNiq
          </p>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
            {day.map((d) => (
              <li key={d.time} className="fold rounded-3xl border border-line bg-white p-5">
                <span className="tabular font-mono text-sm font-semibold text-brand-600">{d.time}</span>
                <p className="mt-2 font-semibold text-ink-900">{d.t}</p>
                <p className="mt-1 text-sm text-ink-600">{d.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <div className="py-8">
        {featureGroups.map((f, i) => {
          const Icon = icons[f.icon];
          return (
            <section key={f.id} id={f.id} className="scroll-mt-28 py-8 sm:py-10">
              <Container className={cn("grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{f.title}</h2>
                  <p className="mt-4 text-lg text-ink-600">{f.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {f.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[15px] text-ink-700">
                        <Check className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden /> {b}
                      </li>
                    ))}
                  </ul>
                  {f.shortcuts && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {f.shortcuts.map((s) => (
                        <span
                          key={s.key}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white py-1 pr-3 pl-1 text-xs text-ink-600"
                        >
                          <Keycap size="sm">{s.key}</Keycap> {s.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {/* Screen pictures are dense: shown from tablets up. Phones get the plain-language summary. */}
                <AppWindow
                  title={`GroNiq · ${f.title}`}
                  className={cn("hidden md:block", i % 2 === 1 && "lg:order-1")}
                  bodyClass="p-4"
                >
                  <Visual id={f.id} />
                </AppWindow>
              </Container>
            </section>
          );
        })}
      </div>

      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Controls"
            title="No rupee leaves without four yeses."
            lead="Payment requisitions travel from Team Leader to Taxation to Account HOD to Treasury. Every step is in the audit log."
          />
          <div className="mt-12">
            <LazyDemo name="approvals" placeholder="min-h-[560px] md:min-h-[350px]" />
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
            <SectionHeading
              align="left"
              eyebrow="Insights"
              title={
                <>
                  See how every rupee of sales <span className="text-gradient">becomes profit.</span>
                </>
              }
            />
            <p className="text-lg text-ink-600 lg:pb-2">
              The Profit Bridge walks from sales, through every cost head, to net profit, any day of the year. With
              Expense Map, Concentration and Heatmaps alongside.
            </p>
          </div>
          <div className="mt-12 rounded-[2rem] border border-line bg-white p-5 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] sm:p-8">
            <LazyDemo name="bridge" placeholder="min-h-[320px] md:min-h-[280px] lg:min-h-[400px] xl:min-h-[480px]" />
          </div>
        </Container>
      </section>

      <section className="bg-brand-50/60 py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Try it" title="Feel the speed of keyboard-first entry." />
          <div className="mt-12">
            <Island>
              <KeyboardPlayground />
            </Island>
          </div>
          <p className="mt-10 text-center">
            <Link href="/ai" className="inline-flex items-center gap-1.5 font-semibold text-brand-700">
              And when you want answers, not entries, there&apos;s GroNiq AI{" "}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </Container>
      </section>

      <CtaBand source="features" />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ])}
      />
    </>
  );
}
