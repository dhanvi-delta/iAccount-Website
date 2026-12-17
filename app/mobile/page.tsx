import { ArrowRight, Bell, CalendarRange, Smartphone, Sparkles, Users } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { AppPhone, ScaledPhone, screenNames, type ScreenKey } from "@/components/sections/app-screens";
import { WhatsAppPhone } from "@/components/sections/mobile-experience";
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
          <ScaledPhone scale={1}>
            <AppPhone screen="summary" />
          </ScaledPhone>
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
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Every screen"
            title="One look across the whole app."
            lead="The same header, the same period picker and the same cards on every report, so your team learns it once."
          />
          <div className="no-scrollbar mt-12 -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:justify-items-center lg:gap-y-12 lg:overflow-visible lg:px-0">
            {(["signin", "sales", "receipt", "bank", "profit"] as ScreenKey[]).map((k) => (
              <figure key={k} className="shrink-0 snap-center">
                <ScaledPhone scale={0.92}>
                  <AppPhone screen={k} />
                </ScaledPhone>
                <figcaption className="mt-3 text-center text-sm font-semibold text-ink-700">
                  {screenNames[k]}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-12 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="On WhatsApp"
              title="No app open? Just message the bot."
              lead="Ask for a balance, the top dues or a GST figure in English, Hindi or Gujarati, and get the answer back in the chat. Ask it to send a reminder and it does."
            />
            <p className="mt-4 text-sm text-ink-500">
              The bot reads the same books as the app, within each person&apos;s rights.
            </p>
          </div>
          <ScaledPhone scale={1}>
            <WhatsAppPhone />
          </ScaledPhone>
        </Container>
      </section>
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
