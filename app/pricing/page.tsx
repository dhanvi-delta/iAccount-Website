import { ArrowRight, BookOpenCheck, Boxes, Check, Layers, Minus, MonitorPlay } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, FaqSection, PageHero } from "@/components/sections/blocks";
import { buttonClass } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { pricingFaqs } from "@/content/faqs";
import { everyPlanIncludes, planComparison, plans, type Plan } from "@/content/plans";
import { cn } from "@/lib/cn";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pricing",
  description:
    "Try GroNiq free in your browser, then choose GroNiq, GroNiq + Operations or Complete Delta iERP. You pay for your users, companies and modules, with implementation, migration, training and support from Delta's own team.",
  path: "/pricing",
});

/* Each column has its own look, so the plans are easy to tell apart at a glance. */
const look = {
  free: {
    card: "border-brand-100 bg-brand-50/70",
    icon: "bg-white text-brand-700",
    chip: "border-brand-200 bg-white text-brand-800",
    check: "text-brand-600",
    muted: "text-ink-600",
    rule: "border-brand-100",
  },
  groniq: {
    card: "border-line bg-white",
    icon: "bg-brand-50 text-brand-700",
    chip: "border-line bg-surface text-ink-700",
    check: "text-brand-600",
    muted: "text-ink-600",
    rule: "border-line",
  },
  operations: {
    card: "border-brand-500 bg-white shadow-[0_30px_60px_-30px_rgb(11_125_137/0.55)] ring-1 ring-brand-500",
    icon: "bg-accent-100 text-accent-700",
    chip: "border-accent-200 bg-accent-50 text-accent-800",
    check: "text-accent-600",
    muted: "text-ink-600",
    rule: "border-line",
  },
  erp: {
    card: "border-night-800 bg-night-900 text-white",
    icon: "bg-white/10 text-sun-300",
    chip: "border-white/15 bg-white/5 text-brand-100",
    check: "text-sun-400",
    muted: "text-brand-100/75",
    rule: "border-white/10",
  },
} as const;

const icons = { free: MonitorPlay, groniq: BookOpenCheck, operations: Boxes, erp: Layers };

type Column = {
  key: keyof typeof look;
  label: string;
  name: string;
  headline: string;
  priceNote: string;
  bestFor: string[];
  cta: { label: string; href: string; variant: "primary" | "secondary" | "night" };
  listTitle: string;
  items: string[];
  badge?: string;
  price?: Plan["price"];
};

const columns: Column[] = [
  {
    key: "free",
    label: "Free",
    name: "Sample demo",
    headline: "₹0",
    priceNote: "No sign-up. Runs in your browser on dummy data.",
    bestFor: ["Anyone curious", "Your accountant", "Your team"],
    cta: { label: "Try sample demo", href: "/sample-demo", variant: "secondary" },
    listTitle: "What you can try",
    items: [
      "A working GroNiq dashboard",
      "Raise a GST invoice",
      "GST returns and the 2B match",
      "Ask GroNiq AI about the demo books",
    ],
  },
  ...plans.map((p): Column => ({
    key: p.id === "groniq" ? "groniq" : p.id === "operations" ? "operations" : "erp",
    label: p.id === "groniq" ? "Accounting" : p.id === "operations" ? "Accounting + operations" : "Full ERP",
    name: p.name,
    headline: p.headline,
    priceNote: "Custom quote, based on your users, companies and modules.",
    bestFor: p.bestFor,
    cta: { label: p.cta, href: "/demo", variant: p.featured ? "primary" : p.id === "erp" ? "night" : "secondary" },
    listTitle: p.listTitle,
    items: p.items,
    badge: p.featured ? "Recommended for manufacturers" : undefined,
    price: p.price,
  })),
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
        lead="Start free with the demo. When you're ready, pick the plan that fits and we'll send a clear quote for your users, companies and modules."
      />

      {/* Plans: one column each, aligned row by row */}
      <section className="pt-8 pb-12 md:pt-12 md:pb-16">
        <Container>
          <ul className="grid grid-cols-1 gap-x-5 md:grid-cols-2 xl:grid-cols-4">
            {columns.map((c) => {
              const l = look[c.key];
              const Icon = icons[c.key];
              const dark = c.key === "erp";
              return (
                <li
                  key={c.name}
                  className={cn(
                    "relative row-span-4 mb-5 grid grid-rows-subgrid rounded-3xl border",
                    l.card,
                    c.badge && "mt-3 md:mt-0",
                  )}
                >
                  {c.badge && (
                    <span className="absolute -top-3.5 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                      {c.badge}
                    </span>
                  )}
                  {/* 1 · Who it is for */}
                  <div className="px-6 pt-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn("grid size-11 place-items-center rounded-2xl", l.icon)}>
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className={cn("text-xs font-semibold tracking-wide uppercase", l.muted)}>{c.label}</span>
                    </div>
                    <h2 className={cn("mt-5 text-xl font-bold", dark ? "text-white" : "text-ink-900")}>{c.name}</h2>
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Best for">
                      {c.bestFor.map((b) => (
                        <li key={b} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", l.chip)}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* 2 · Price or headline */}
                  <div className="px-6 pt-6">
                    {c.price ? (
                      <p className={cn("text-3xl font-bold tracking-tight", dark ? "text-white" : "text-ink-900")}>
                        <span className={cn("text-base font-semibold", l.muted)}>From </span>
                        {c.price.from}
                        <span className={cn("text-base font-medium", l.muted)}> {c.price.per}</span>
                      </p>
                    ) : (
                      <p
                        className={cn(
                          "text-[1.75rem] leading-tight font-bold tracking-tight",
                          dark ? "text-white" : c.key === "free" ? "text-brand-700" : "text-ink-900",
                        )}
                      >
                        {c.headline}
                      </p>
                    )}
                    <p className={cn("mt-1.5 text-sm", l.muted)}>{c.priceNote}</p>
                  </div>
                  {/* 3 · Action */}
                  <div className="px-6 pt-6">
                    <Link href={c.cta.href} className={buttonClass(c.cta.variant, "md", "w-full")}>
                      {c.cta.label} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                  {/* 4 · What is in it */}
                  <div className="px-6 pt-6 pb-7">
                    <div className={cn("border-t pt-5", l.rule)}>
                      <p className={cn("text-sm font-semibold", dark ? "text-white" : "text-ink-900")}>
                        {c.listTitle}
                        {c.listTitle.startsWith("Everything") && ":"}
                      </p>
                      <ul className="mt-3.5 space-y-3">
                        {c.items.map((i) => (
                          <li
                            key={i}
                            className={cn("flex gap-2.5 text-[15px]", dark ? "text-brand-50" : "text-ink-700")}
                          >
                            <Check className={cn("mt-0.5 size-4.5 shrink-0", l.check)} aria-hidden /> {i}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Included in every plan */}
          <div className="mt-3 flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 font-semibold text-ink-900">
              Included in every plan
              <span className="block text-sm font-normal text-ink-500">From Delta&apos;s own team, not dealers</span>
            </p>
            <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {everyPlanIncludes.map((x) => (
                <li key={x} className="flex gap-2 text-sm text-ink-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Compare plans */}
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Compare plans"
            title="See exactly what each plan adds."
            lead="Every plan builds on the one before it, on the same set of books."
          />
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border border-line bg-white">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">What each GroNiq plan includes</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[44%] p-4 text-sm font-semibold text-ink-500 sm:p-5">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className={cn(
                        "p-2 text-center align-bottom text-sm font-bold text-ink-900 sm:p-4",
                        p.featured && "bg-brand-50/70",
                      )}
                    >
                      <span className="sm:hidden">
                        {p.id === "groniq" ? "GroNiq" : p.id === "operations" ? "+ Ops" : "iERP"}
                      </span>
                      <span className="hidden sm:inline">{p.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {planComparison.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={4}
                      className="bg-surface/70 px-4 pt-5 pb-2 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase sm:px-5"
                    >
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line/70">
                      <th scope="row" className="p-4 text-sm font-medium text-ink-800 sm:px-5">
                        {r.label}
                      </th>
                      {r.in.map((on, i) => (
                        <td key={i} className={cn("p-2 text-center sm:p-4", plans[i].featured && "bg-brand-50/70")}>
                          {on ? (
                            <Check className="mx-auto size-5 text-brand-600" aria-label="Included" />
                          ) : (
                            <Minus className="mx-auto size-4 text-ink-300" aria-label="Not included" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr className="border-t border-line">
                  <td className="p-4 text-sm text-ink-500 sm:px-5">Price</td>
                  {plans.map((p) => (
                    <td
                      key={p.id}
                      className={cn(
                        "p-2 text-center text-sm font-semibold text-ink-900 sm:p-4",
                        p.featured && "bg-brand-50/70",
                      )}
                    >
                      {p.price ? `From ${p.price.from}` : "Quote"}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-6 text-center">
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline"
            >
              Not sure which plan? Our team will help you choose <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </Container>
      </section>

      <FaqSection title="Pricing questions" groups={[{ label: "Pricing", faqs: pricingFaqs }]} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <CtaBand source="pricing" title="Get a quote that fits your business." />
    </>
  );
}
