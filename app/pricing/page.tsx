import { ArrowRight, Check } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, FaqList, PageHero } from "@/components/sections/blocks";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import type { Faq } from "@/content/faqs";
import { cn } from "@/lib/cn";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Pricing",
  description:
    "iAccount pricing is tailored to your business: users, companies and the Delta modules you need. Implementation, migration, training and support from Delta's own team.",
  path: "/pricing",
});

// TODO (owner): decide on public plans. Until then, this page is quote-based and shows no prices.
const plans = [
  {
    name: "iAccount",
    for: "For businesses that want modern, GST-ready books first.",
    items: [
      "All 19 iAccount modules",
      "DeltaIQ AI assistant",
      "GST & TDS reports, GSTR-2B matching",
      "160+ reports and your own",
      "4-level payment approvals",
    ],
  },
  {
    name: "iAccount + Operations",
    for: "For manufacturers and traders who want stock and gate tied to the books.",
    items: [
      "Everything in iAccount",
      "Delta Inventory",
      "Gate & barcode module",
      "Vendor Portal",
      "Purchase-to-pay in one flow",
    ],
    featured: true,
  },
  {
    name: "Complete Delta iERP",
    for: "For businesses running production, projects, HR and sales on one platform.",
    items: [
      "Everything in Operations",
      "PPC: production planning & control",
      "CRM, Proniq and TrackoniQ",
      "MyTime HR & payroll",
      "Custom workflows and reports",
    ],
  },
];

const faqs: Faq[] = [
  {
    q: "Why isn't there a price list?",
    a: "Every business needs a different mix of users, companies and modules, and many need custom reports or approvals. We quote after a short call so you only pay for what you use.",
  },
  {
    q: "Can I start small and add modules later?",
    a: "Yes. Every Delta product works on its own or as part of iERP, so you can add modules later without migrating.",
  },
  {
    q: "What does every quote include?",
    a: "Implementation, data migration, training for your team in English, Hindi or Gujarati, and AMC support from Delta's engineering team.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Pay for what your business uses. <span className="text-gradient">Not a rupee more.</span>
          </>
        }
        lead="Pricing is tailored to your users, companies and modules. Tell us about your business and we'll send a clear quote."
      />
      <section className="pb-20 sm:pb-28">
        <Container>
          <ul className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {plans.map((p) => (
              <li
                key={p.name}
                className={cn(
                  "relative flex flex-col rounded-3xl border p-7",
                  p.featured
                    ? "border-brand-500 bg-white shadow-[0_30px_60px_-30px_rgb(23_120_135/0.6)]"
                    : "border-line bg-white",
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    Recommended for manufacturers
                  </span>
                )}
                <p className="text-xl font-bold text-ink-900">{p.name}</p>
                <p className="mt-2 text-sm text-ink-600">{p.for}</p>
                <p className="mt-6 text-3xl font-bold text-ink-900">Custom quote</p>
                <p className="text-xs text-ink-500">Based on users, companies and modules</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-ink-700">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
                <Link href="/demo" className={buttonClass(p.featured ? "primary" : "secondary", "md", "mt-8 w-full")}>
                  Get a quote <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-3xl bg-brand-50 p-7">
            <p className="font-semibold text-ink-900">Included in every quote</p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Needs assessment & setup",
                "Data migration",
                "Training in English, Hindi or Gujarati",
                "AMC support from Delta engineers",
              ].map((x) => (
                <li key={x} className="flex gap-2 text-sm text-ink-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <section className="bg-surface py-20 sm:py-28">
        <Container className="max-w-3xl">
          <FaqList faqs={faqs} />
        </Container>
        <JsonLd
          data={[
            faqLd(faqs),
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Pricing", path: "/pricing" },
            ]),
          ]}
        />
      </section>
      <CtaBand source="pricing" title="Get a quote that fits your business." />
    </>
  );
}
