import { ArrowRight, Eye, Lock, MessageCircle } from "lucide-react";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { LazyDemo } from "@/components/lazy-demo";
import { CtaBand, FaqList, GoLiveSteps, IndustriesGrid, ProductBento, Proof } from "@/components/sections/blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { AiEquation } from "@/components/sections/ai-blocks";
import { HeroArt } from "@/components/sections/hero-art";
import { MotionBackground } from "@/components/sections/motion-background";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { StatsBand } from "@/components/sections/stats-band";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { homeFaqs } from "@/content/faqs";
import { faqLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <section className="relative overflow-hidden">
        <MotionBackground />
        <Container className="relative grid grid-cols-1 items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20 lg:pb-24">
          <div>
            <Eyebrow>Delta iAccount + AI</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.02] font-bold tracking-tight text-balance text-ink-900 sm:text-6xl lg:text-7xl">
              Your accounts.
              <br />
              <span className="text-gradient">Now with answers.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-600 sm:text-xl">
              Delta iAccount is GST-ready accounting for Indian businesses, with{" "}
              <strong className="font-semibold text-ink-900">DeltaIQ AI</strong> built in. Ask your books anything in
              plain words, and get the figure, a chart and the report behind it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/demo" size="lg">
                Book a free demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="#deltaiq" variant="secondary" size="lg">
                See DeltaIQ in action
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600">
              {[
                "GST, e-way bill & TDS ready",
                "Keyboard-first like you're used to",
                "Made & supported in Ahmedabad",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-leaf-500" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroArt>
            <DeltaIQChat variant="hero" />
          </HeroArt>
        </Container>
        <Container className="relative pb-14">
          <Island>
            <StatsBand />
          </Island>
        </Container>
      </section>

      {/* 2 · Clients */}
      <ClientMarquee />

      {/* 2b · Books + AI = Answers */}
      <section className="relative overflow-hidden bg-linear-to-b from-white to-brand-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="iAccount + AI"
            title={
              <>
                Books by iAccount. <span className="text-gradient">Answers by AI.</span>
              </>
            }
            lead="Delta iAccount keeps your books right. DeltaIQ, the AI inside it, reads them for you and answers in seconds, with the proof attached."
          />
          <div className="mt-16">
            <AiEquation />
          </div>
        </Container>
      </section>

      {/* 3 · Bahi-khata to DeltaIQ */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="From bahi-khata to AI"
            title={
              <>
                Indian books have come a long way.
                <br className="hidden sm:block" /> <span className="text-gradient">Yours can take the last step.</span>
              </>
            }
            lead="Every generation made accounting faster. iAccount + DeltaIQ makes it answer back."
          />
          <div className="mt-16">
            <LazyDemo name="timeline" placeholder="min-h-[1200px] sm:min-h-[600px] lg:min-h-[320px]" />
          </div>
        </Container>
      </section>

      {/* 4 · Meet DeltaIQ (Intelligence mode) */}
      <IntelligencePanel id="deltaiq">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            night
            eyebrow="Meet DeltaIQ"
            title={
              <>
                Ask your books anything.{" "}
                <span className="text-gradient-night">Get the answer, the chart and the proof.</span>
              </>
            }
            lead="DeltaIQ lives inside iAccount. Press Alt+K on any screen and ask the way you'd ask your accountant: typed or spoken, in your own words."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                t: "Asks in your words",
                d: "Type or speak, the way you’d ask your accountant, even in Gujarati: “Mane bank balance janav”.",
              },
              {
                icon: Lock,
                t: "Reads only, within your rights",
                d: "It never enters or changes anything, and only answers from reports the person asking can open.",
              },
              {
                icon: Eye,
                t: "Shows its work",
                d: "Every answer links to the report it came from, so you can open the screen and see the same figures.",
              },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="fold rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-mint-400/15 text-mint-300">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-lg font-semibold text-white">{t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100/75">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <p className="mb-5 text-sm font-semibold tracking-[0.14em] text-mint-300 uppercase">
              Pick your role. Pick a question. Watch DeltaIQ answer.
            </p>
            <LazyDemo name="askLibrary" placeholder="min-h-[1270px] md:min-h-[1100px] lg:min-h-[650px]" />
          </div>
        </Container>

        {/* 5 · Books that check themselves */}
        <div className="border-t border-white/10">
          <Container className="py-20 sm:py-28">
            <SectionHeading
              night
              eyebrow="Needs attention"
              title={
                <>
                  Books that <span className="text-gradient-night">check themselves.</span>
                </>
              }
              lead="iAccount watches for the problems accountants find at year-end, and tells you today, in plain words. Press Fix and watch the books balance."
            />
            <div className="mt-14">
              <LazyDemo name="selfChecking" placeholder="min-h-[1240px] md:min-h-[910px] lg:min-h-[480px]" />
            </div>
          </Container>
        </div>
      </IntelligencePanel>

      {/* 5b · Seven clicks or one question */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Why AI in accounts"
            title={
              <>
                Seven clicks, <span className="text-gradient">or one question.</span>
              </>
            }
            lead="Every day an owner asks something simple: who owes us, how are sales, are we in profit? Here is the difference DeltaIQ makes."
          />
          <div className="mt-14">
            <LazyDemo name="clicks" placeholder="min-h-[820px] lg:min-h-[530px]" />
          </div>
        </Container>
      </section>

      {/* 6 · Product tour */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="The product"
            title="Everything the accounts team needs. Nothing they have to type twice."
            lead="19 modules, from vouchers to fixed assets, sharing one set of items, parties and ledgers with the rest of Delta iERP."
          />
          <div className="mt-14">
            <ProductBento />
          </div>
        </Container>
      </section>

      {/* 7 · Watch a sale post itself */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Double entry, done for you"
            title={
              <>
                Watch a sale <span className="text-gradient">post itself.</span>
              </>
            }
            lead="Raise one invoice. iAccount writes the entries, moves the trial balance and updates every report. Debit equals credit, every time."
          />
          <div className="mt-12">
            <LazyDemo name="ledger" placeholder="min-h-[920px] md:min-h-[830px] lg:min-h-[470px]" />
          </div>
        </Container>
      </section>

      {/* 8 · Keyboard playground */}
      <section className="relative overflow-hidden bg-brand-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Keyboard-first"
            title="Built for people who never touch the mouse."
            lead="Your accountants already think in F-keys. iAccount keeps that speed and adds a modern screen behind every key."
          />
          <div className="mt-12">
            <LazyDemo name="keyboard" placeholder="min-h-[780px] lg:min-h-[440px]" />
          </div>
        </Container>
      </section>

      {/* 9 · GST */}
      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="GST & TDS"
              title="Upload GSTR-2B. iAccount does the matching."
              lead="Download the JSON from the GST portal, upload it, and see which supplier bills match, which differ and which are missing, before you claim credit."
            />
            <ul className="mt-8 grid grid-cols-2 gap-2.5 text-sm">
              {[
                "GSTR-1",
                "GSTR-3B",
                "GSTR-2B reconciliation",
                "E-way bill details",
                "TDS reports",
                "RCM register",
                "MSME supplier payments",
                "ClearTax partner",
              ].map((x) => (
                <li key={x} className="rounded-xl border border-line bg-white px-3 py-2 font-medium text-ink-800">
                  {x}
                </li>
              ))}
            </ul>
            <ButtonLink href="/gst-tds" variant="secondary" className="mt-8">
              GST & TDS in iAccount <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
          <LazyDemo name="gstr2b" placeholder="min-h-[1260px] sm:min-h-[745px]" />
        </Container>
      </section>

      {/* 10 · Approvals */}
      <section className="bg-surface py-20 sm:py-28">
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

      {/* 11 · Profit bridge */}
      <section className="py-20 sm:py-28">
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

      {/* 12 · Ecosystem */}
      <section className="overflow-hidden bg-linear-to-b from-brand-50/70 to-white py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Works alone. Better together."
            title="iAccount at the centre of Delta iERP."
            lead="Start with accounts. Add Inventory, Gate, Vendor Portal or PPC later, without migrating. Everything lands in the same books."
          />
          <div className="mt-14">
            <LazyDemo name="orbit" placeholder="min-h-[660px] md:min-h-[865px] lg:min-h-[590px]" />
          </div>
        </Container>
      </section>

      {/* 13 · Industries */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="Shaped by 15 years of Indian shop floors and sites."
            lead="Delta has built software for manufacturers, contractors and distributors since 2010. iAccount carries that knowledge."
          />
          <div className="mt-14">
            <IndustriesGrid />
          </div>
        </Container>
      </section>

      {/* 14 · Proof */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Results" title="Faster closes. Clearer numbers. Local support." />
          <div className="mt-14">
            <Proof />
          </div>
        </Container>
      </section>

      {/* 15 · Go live */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How we get you live"
            title="Implemented by the people who built it."
            lead="Delta's own engineering team in Ahmedabad takes you from requirement study to go-live and beyond."
          />
          <div className="mt-12">
            <GoLiveSteps />
          </div>
        </Container>
      </section>

      {/* 16 · Calculator */}
      <section className="bg-brand-50/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Your month-end"
            title="What would a faster close give back?"
            lead="Move the sliders to estimate the time your team gets back each month."
          />
          <div className="mt-12">
            <LazyDemo name="calculator" placeholder="min-h-[645px] md:min-h-[570px] lg:min-h-[350px]" />
          </div>
        </Container>
      </section>

      {/* 17 · FAQ */}
      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, answered."
            lead={
              <>
                Still curious? Ask DeltaIQ about the sample books with <span className="font-mono text-sm">Alt+K</span>,
                or call our team.
              </>
            }
          />
          <FaqList faqs={homeFaqs} />
        </Container>
        <JsonLd data={faqLd(homeFaqs)} />
      </section>

      {/* 18 · CTA */}
      <CtaBand source="home" />
    </>
  );
}
