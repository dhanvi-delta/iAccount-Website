import { ArrowRight, Check, FilePlus2, Filter, Landmark, MousePointerClick, PlayCircle, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { LazyDemo } from "@/components/lazy-demo";
import { DemoApp, StartTourButton } from "@/components/free-demo/demo-app";
import { CtaBand, FaqSection, GoLiveSteps } from "@/components/sections/blocks";
import { MotionBackground } from "@/components/sections/motion-background";
import { ButtonLink } from "@/components/ui/button";
import { Coin } from "@/components/ui/coin";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import type { Faq } from "@/content/faqs";
import { demoCompany } from "@/content/demo-data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free demo: try GroNiq in your browser",
  description:
    "Click through a working GroNiq dashboard with dummy data: sales, receivables, payables, cash, GST returns and reports. Raise a GST invoice and ask GroNiq AI. No sign-up.",
  path: "/free-demo",
});

const tryList = [
  { icon: MousePointerClick, t: "Click any number", d: "Every dashboard card opens the detail behind it." },
  { icon: Filter, t: "Change period and branch", d: "This month, this quarter or the year; all branches or one." },
  { icon: FilePlus2, t: "Raise a GST invoice", d: "Watch receivables, sales and GST update instantly." },
  { icon: Landmark, t: "Check GST returns", d: "GSTR-3B summary, GSTR-1 counts and the 2B match." },
  { icon: Sparkles, t: "Ask GroNiq AI", d: "Ask about dues, sales, GST or cash, in plain words." },
  { icon: PlayCircle, t: "Take the tour", d: "Six short steps through the main screens." },
];

const faqs: Faq[] = [
  {
    q: "Is this real data?",
    a: `No. ${demoCompany.name}, its customers, suppliers, banks and every figure are invented dummy data, made up for this demo.`,
  },
  {
    q: "Is anything I do saved?",
    a: "No. Invoices you raise live only in this browser tab. Refresh the page, or press Reset, and the demo starts again.",
  },
  {
    q: "Is this the full product?",
    a: "It is a guided slice of GroNiq: dashboard, sales invoices, receivables, payables, cash & bank, GST and a few reports. The full product has 19 modules, 160+ reports, approvals, fixed assets and more.",
  },
  {
    q: "Does GroNiq AI work in the demo?",
    a: "Yes. Ask anything about the dummy company's books, such as sales for a month, a customer's dues, GST or bank balances, in English, Hindi or Gujarati. Every figure is calculated from the books, never guessed. In GroNiq, GroNiq AI answers from your own books, within each person's rights.",
  },
  {
    q: "Can I see it with numbers like mine?",
    a: "Yes. Book a live demo and Delta's team will walk you through GroNiq and its AI on a business like yours, in English, Hindi or Gujarati.",
  },
];

export default function FreeDemoPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MotionBackground />
        <Container className="relative pt-12 pb-10 md:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>Free demo · no sign-up</Eyebrow>
              <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-6xl">
                Try GroNiq. <span className="text-gradient">Right here, right now.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-ink-600">
                A working dashboard for {demoCompany.name}, an invented company with dummy data. Click anything, raise a
                GST invoice, check returns and ask GroNiq AI. Nothing to install.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <StartTourButton className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand-600 via-brand-600 to-ocean-600 px-7 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(11_125_137/0.6)] hover:brightness-110">
                  <PlayCircle className="size-5" aria-hidden /> Start the guided tour
                </StartTourButton>
                <ButtonLink href="/demo" variant="secondary" size="lg">
                  Book a live demo <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600">
                {["No sign-up", "Dummy data only", "Nothing is saved", "Works on your phone"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="size-4 text-accent-600" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <LazyDemo name="tourFilm" placeholder="aspect-video" />
              <p className="mt-2 text-center text-xs text-ink-500">
                Tour guide video · 45 seconds · then try each step below
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Free demo dashboard" className="pb-16">
        <Container>
          <DemoApp />
        </Container>
      </section>

      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Things to try" title="Six things to do in the next five minutes" />
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tryList.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="fold flex gap-4 rounded-3xl border border-line bg-white p-5">
                <Coin size="md">{i + 1}</Coin>
                <span>
                  <span className="flex items-center gap-2 font-semibold text-ink-900">
                    <Icon className="size-4 text-brand-600" aria-hidden /> {t}
                  </span>
                  <span className="mt-1 block text-sm text-ink-600">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="From demo to your books"
            title="Liked the demo? Here is how you go live."
            lead="Delta's own team in Ahmedabad sets GroNiq up around how your business works."
          />
          <div className="mt-12">
            <GoLiveSteps />
          </div>
        </Container>
      </section>

      <FaqSection className="bg-surface" title="About the free demo" groups={[{ label: "Free demo", faqs }]} />

      <CtaBand source="free-demo" title="Now see it with numbers like yours." />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Free demo", path: "/free-demo" },
        ])}
      />
    </>
  );
}
