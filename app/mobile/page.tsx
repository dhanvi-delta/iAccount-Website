import { ArrowRight, Bell, CalendarRange, Smartphone, Sparkles, Users } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { AppSummaryPhone } from "@/components/sections/app-summary-phone";
import { MobileExperience } from "@/components/sections/mobile-experience";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Mobile experience: GroNiq on your phone and WhatsApp",
  description:
    "See sales, receivables, purchases, payables, bank and cash for any period on your phone, send reminders, and ask the GroNiq bot on WhatsApp. Same books as on the desktop.",
  path: "/mobile",
});

const points = [
  { icon: CalendarRange, t: "Any period, one tap", d: "Step through months or pick a range. Every tile updates." },
  {
    icon: Smartphone,
    t: "Ten figures at a glance",
    d: "Sales, receivables, purchase, payables, receipts, payments, bank, cash, credit and debit notes.",
  },
  {
    icon: Bell,
    t: "Approvals in your pocket",
    d: "Approve purchase orders and payments, with the same four-level control.",
  },
  { icon: Users, t: "Parties and reminders", d: "Open a customer, see what is due, and send a reminder on WhatsApp." },
];

export default function MobilePage() {
  return (
    <>
      <PageHero
        eyebrow="Mobile experience"
        title={
          <>
            Your whole accounts summary, <span className="text-gradient">in one thumb-reach screen.</span>
          </>
        }
        lead="The GroNiq mobile app shows the figures you check every day, for any period. Same books as the desktop, so the numbers always agree."
      />
      <section className="pb-12 md:pb-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <AppSummaryPhone />
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Summary screen"
              title="Everything you check first, on the home screen."
              lead="Pick a period at the top. Each tile opens the report behind it. Quick access takes you to the Day Book, flows, users and analytics."
            />
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {points.map(({ icon: Icon, t, d }) => (
                <li key={t} className="fold rounded-3xl border border-line bg-white p-5">
                  <p className="flex items-center gap-3 font-semibold text-ink-900">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    {t}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/demo">
                See it in a live demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/sample-demo" variant="secondary">
                Try sample demo
              </ButtonLink>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-ink-500">
              <Sparkles className="size-4 text-accent-600" aria-hidden /> Figures shown are dummy data for an invented
              company.
            </p>
          </div>
        </Container>
      </section>
      <MobileExperience />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Mobile experience", path: "/mobile" },
        ])}
      />
      <CtaBand source="mobile" />
    </>
  );
}
