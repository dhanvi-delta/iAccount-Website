import { ArrowRight, Check, Eye, Lock, MessageCircle, PlayCircle } from "lucide-react";
import { Island } from "@/components/island";
import { LazyDemo } from "@/components/lazy-demo";
import { CtaBand, FaqSection, GoLiveSteps, IndustriesGrid, ProductBento, Proof } from "@/components/sections/blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { AiEquation } from "@/components/sections/ai-blocks";
import { HeroAsk } from "@/components/sections/hero-ask";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { StatsBand } from "@/components/sections/stats-band";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { homeFaqGroups } from "@/content/faqs";

export default function Home() {
  return (
    <>
      {/* 1 · Hero: the headline, an ask bar that really answers, and the product film */}
      <section className="relative overflow-hidden bg-night-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 size-[52rem] -translate-x-1/2 animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(26_171_171/0.35),transparent)]" />
          <div className="absolute top-[38rem] -left-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(103_173_76/0.22),transparent)]" />
          <div className="absolute top-[30rem] -right-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(82_192_194/0.2),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        </div>
        <Container className="relative pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow night>Delta iAccount + AI</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-6xl lg:text-[5.25rem]">
              Accounting software that{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-gradient-night">answers back.</span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-[0.28em] w-full"
                >
                  <path
                    d="M4 16 C 70 5, 160 4, 296 12"
                    fill="none"
                    stroke="#8fcb6e"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    className="animate-draw"
                  />
                </svg>
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-brand-100/80 sm:text-xl">
              GST-ready books for Indian businesses, with{" "}
              <strong className="font-semibold text-white">DeltaIQ AI</strong> built in. Ask in plain words and get the
              figure, a chart and the report behind it, calculated from your books and never guessed.
            </p>
            <div className="mt-9">
              <Island>
                <HeroAsk />
              </Island>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/demo" size="lg">
                Book a live demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/free-demo" size="lg" variant="nightGhost">
                Try the free demo
              </ButtonLink>
              <a
                href="#product-film"
                className="inline-flex h-12 items-center gap-2 px-3 font-semibold text-mint-300 hover:text-mint-400"
              >
                <PlayCircle className="size-5" aria-hidden /> Watch the 50-second film
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-brand-100/75">
              {[
                "GST, e-way bill & TDS ready",
                "Keyboard-first like you're used to",
                "Made & supported in Ahmedabad",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-mint-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div id="product-film" className="relative mx-auto mt-14 max-w-6xl scroll-mt-24">
            <div
              aria-hidden
              className="absolute -inset-x-10 -inset-y-8 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(26_171_171/0.35),transparent)] blur-2xl"
            />
            <div className="relative">
              <LazyDemo
                name="productFilm"
                placeholder="aspect-video rounded-[1.25rem] bg-night-950 ring-1 ring-white/10"
              />
            </div>
            <p className="relative mt-3 text-center text-xs text-brand-100/60">
              Product film · Record, Comply, Understand, Ask, Control · dummy data for an invented company
            </p>
          </div>

          <div className="mt-14 border-t border-white/10 pt-10">
            <Island>
              <StatsBand night />
            </Island>
          </div>
        </Container>
      </section>

      {/* 2 · Clients */}
      <ClientMarquee />

      {/* 2b · Books + AI = Answers */}
      <section className="relative overflow-hidden bg-linear-to-b from-white to-brand-50/60 py-12 md:py-20">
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
          <div className="mt-12">
            <AiEquation />
          </div>
        </Container>
      </section>

      {/* 3 · Bahi-khata to DeltaIQ */}
      <section className="py-12 md:py-20">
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
          <div className="mt-12">
            <LazyDemo name="timeline" placeholder="min-h-[1200px] sm:min-h-[600px] lg:min-h-[320px]" />
          </div>
        </Container>
      </section>

      {/* 4 · Meet DeltaIQ (Intelligence mode) */}
      <IntelligencePanel id="deltaiq">
        <Container className="py-12 md:py-20">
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
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                t: "Asks in your words",
                d: "Type or speak, the way you’d ask your accountant, even in Gujarati: “Aaje bank ma ketla paisa chhe?”",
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
          <div className="mt-10">
            <p className="mb-5 text-sm font-semibold tracking-[0.14em] text-mint-300 uppercase">
              Pick your role. Pick a question. Watch DeltaIQ answer.
            </p>
            <LazyDemo name="askLibrary" placeholder="min-h-[1270px] md:min-h-[1100px] lg:min-h-[650px]" />
          </div>
        </Container>
      </IntelligencePanel>

      {/* 5a · Tour guide film */}
      <section className="py-12 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Tour guide"
              title={
                <>
                  New to iAccount? <span className="text-gradient">Take the 45-second tour.</span>
                </>
              }
              lead="Six steps through the Free demo: pick a period and a branch, open any number, raise a GST invoice, check the return and ask DeltaIQ. Then try each step yourself."
            />
            <ol className="mt-7 grid grid-cols-2 gap-2 text-sm">
              {[
                "Pick a period",
                "Pick a branch",
                "Click any number",
                "Raise an invoice",
                "Check GST",
                "Ask DeltaIQ",
              ].map((x, i) => (
                <li
                  key={x}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2 font-medium text-ink-800"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {i + 1}
                  </span>
                  {x}
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/free-demo">
                Open the Free demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/watch" variant="secondary">
                Watch both films
              </ButtonLink>
            </div>
          </div>
          <LazyDemo name="tourFilm" placeholder="aspect-video" />
        </Container>
      </section>

      {/* 5b · Plan finder: a personal setup in four questions, and a demo request */}
      <section id="plan-finder" className="scroll-mt-24 bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Plan finder"
            title={
              <>
                Find your iAccount setup <span className="text-gradient">in 30 seconds.</span>
              </>
            }
            lead="Answer four quick questions. See the plan, the modules to switch on and how Delta moves your data, then get a demo built around it."
          />
          <div className="mt-10">
            <LazyDemo name="planFinder" placeholder="min-h-[1500px] lg:min-h-[760px]" />
          </div>
        </Container>
      </section>

      {/* 6 · Product tour */}
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="The product"
            title="Everything the accounts team needs. Nothing they have to type twice."
            lead="19 modules, from vouchers to fixed assets, sharing one set of items, parties and ledgers with the rest of Delta iERP."
          />
          <div className="mt-10">
            <ProductBento />
          </div>
        </Container>
      </section>

      {/* 7 · Watch a sale post itself */}
      <section className="py-12 md:py-20">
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
      <section className="relative overflow-hidden bg-brand-50/60 py-12 md:py-20">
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
      <section className="py-12 md:py-20">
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

      {/* 11 · Profit bridge */}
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

      {/* 12 · Ecosystem */}
      <section className="overflow-hidden bg-linear-to-b from-brand-50/70 to-white py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Works alone. Better together."
            title="iAccount at the centre of Delta iERP."
            lead="Start with accounts. Add Inventory, Gate, Vendor Portal or PPC later, without migrating. Everything lands in the same books."
          />
          <div className="mt-10">
            <LazyDemo name="orbit" placeholder="min-h-[660px] md:min-h-[865px] lg:min-h-[590px]" />
          </div>
        </Container>
      </section>

      {/* 13 · Industries */}
      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="Shaped by 15 years of Indian shop floors and sites."
            lead="Delta has built software for manufacturers, contractors and distributors since 2010. iAccount carries that knowledge."
          />
          <div className="mt-10">
            <IndustriesGrid />
          </div>
        </Container>
      </section>

      {/* 14 · Proof */}
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Results" title="Faster closes. Clearer numbers. Local support." />
          <div className="mt-10">
            <Proof />
          </div>
        </Container>
      </section>

      {/* 15 · Go live */}
      <section className="py-12 md:py-20">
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
      <section className="bg-brand-50/60 py-12 md:py-20">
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
      <FaqSection
        groups={homeFaqGroups}
        lead="Everything people ask us about Delta iAccount and DeltaIQ, in one place."
      />

      {/* 18 · CTA */}
      <CtaBand source="home" />
    </>
  );
}
