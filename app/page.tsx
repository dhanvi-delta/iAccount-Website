import { ArrowRight, Check, PlayCircle } from "lucide-react";
import Link from "next/link";
import { Island } from "@/components/island";
import { LazyDemo } from "@/components/lazy-demo";
import { CtaBand, FaqSection } from "@/components/sections/blocks";
import { AiEquation } from "@/components/sections/ai-blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { GstSection } from "@/components/sections/gst-section";
import { HeroAsk } from "@/components/sections/hero-ask";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { MobileExperience } from "@/components/sections/mobile-experience";
import { StatsBand } from "@/components/sections/stats-band";
import { SwitchSection } from "@/components/sections/switch-section";
import { ButtonLink } from "@/components/ui/button";
import { ExpandOnPhones } from "@/components/ui/expand-on-phones";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { homeFaqGroups } from "@/content/faqs";

export default function Home() {
  return (
    <>
      {/* 1 · Hero: the headline, an ask bar that really answers, and the brand film: a silent loop from
          the bahi-khata ledger to software, GST, and asking your books (components/film/brand-film.tsx) */}
      <section className="relative overflow-hidden bg-night-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-56 left-1/2 size-[56rem] -translate-x-1/2 animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.34),transparent)]" />
          <div className="absolute top-40 -right-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_156_192/0.22),transparent)]" />
          <div className="absolute top-[44rem] -left-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(248_176_48/0.12),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        </div>

        <Container className="relative pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow night>GST-ready accounting + AI</Eyebrow>
            <h1 className="mt-7 text-[2.9rem] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[4.4rem] lg:text-[5.4rem]">
              <span className="assistant-wrap block">Accounting that</span>
              <span className="relative inline-block whitespace-nowrap">
                <span className="text-gradient-night">answers back.</span>
                {/* A hand-drawn underline that draws itself, in the check's amber */}
                <svg
                  aria-hidden
                  viewBox="0 0 300 18"
                  className="absolute inset-x-0 -bottom-2 h-auto w-full sm:-bottom-3"
                >
                  <path
                    d="M4 12 C 70 3, 160 2, 296 8"
                    fill="none"
                    stroke="#f8b030"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    className="animate-draw"
                    style={{ animationDelay: "0.7s", animationDuration: "0.9s" }}
                  />
                </svg>
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed md:mt-8 md:text-lg text-pretty text-brand-100/80 sm:text-xl">
              <strong className="font-semibold text-white">GroNiq</strong> runs your billing, GST and ledgers for Indian
              businesses. Then ask your books anything in plain words, in English, Hindi or Gujarati, and get the
              figure, a chart and the report behind it: calculated from your books, never guessed.
            </p>
            <div className="mt-9">
              <Island>
                <HeroAsk align="center" />
              </Island>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/demo" size="lg">
                Book a live demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/sample-demo" size="lg" variant="nightGhost" className="max-sm:hidden">
                Try sample demo
              </ButtonLink>
              <Link
                href="/watch"
                className="inline-flex h-12 items-center gap-2 px-2 font-semibold text-sun-300 hover:text-sun-400 max-sm:hidden"
              >
                <PlayCircle className="size-5" aria-hidden /> Watch the product film
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-brand-100/75">
              {[
                "GST, e-way bill & TDS ready",
                "ClearTax filing partner",
                "Built & supported in Ahmedabad since 2010",
              ].map((t, i) => (
                <li key={t} className={`items-center gap-2 ${i === 0 ? "flex" : "hidden sm:flex"}`}>
                  <Check className="size-4 text-sun-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* The brand film: a silent loop, from the ledger to AI */}
          <div className="relative mx-auto mt-10 max-w-6xl md:mt-16">
            <div
              aria-hidden
              className="absolute -inset-x-10 -inset-y-8 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.38),transparent)] blur-2xl"
            />
            <div className="relative rounded-[1.7rem] bg-linear-to-b from-white/30 via-white/10 to-white/0 p-px shadow-[0_70px_140px_-50px_rgb(0_0_0/0.85)]">
              <LazyDemo
                name="brandFilm"
                props={{ bare: true }}
                placeholder="aspect-video rounded-[1.6rem] bg-night-950"
              />
            </div>
          </div>

          <div className="mt-14 hidden border-t border-white/10 pt-10 md:block">
            <Island>
              <StatsBand night />
            </Island>
          </div>
        </Container>
      </section>

      {/* 2 · Built for */}
      <ClientMarquee />

      {/* 3 · The story: from bahi-khata to AI (why now) */}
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
            lead="Every generation made accounting faster. GroNiq makes it answer back."
          />
          <div className="mt-12">
            <LazyDemo name="timeline" placeholder="min-h-[1200px] sm:min-h-[600px] lg:min-h-[320px]" />
          </div>
        </Container>
      </section>

      {/* 4 · The idea in one line: Books + AI = Answers */}
      <section className="relative overflow-hidden bg-linear-to-b from-white to-brand-50/60 py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="GroNiq + AI"
            title={
              <>
                Books by GroNiq. <span className="text-gradient">Answers by AI.</span>
              </>
            }
            lead="GroNiq keeps your books right. GroNiq AI, the AI inside it, reads them for you and answers in seconds, with the proof attached."
          />
          <div className="mt-12 hidden md:block">
            <AiEquation />
          </div>
          {/* Phones: the same idea as one line instead of three tall cards */}
          <ol
            aria-label="Books plus AI equals answers"
            className="mt-8 flex items-center justify-center gap-2 md:hidden"
          >
            <li className="rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink-900 shadow-sm">
              GroNiq
            </li>
            <li aria-hidden className="font-bold text-brand-600">
              +
            </li>
            <li className="rounded-full border border-accent-200 bg-accent-50 px-3.5 py-2 text-sm font-semibold text-accent-800 shadow-sm">
              GroNiq AI
            </li>
            <li aria-hidden className="font-bold text-brand-600">
              =
            </li>
            <li className="rounded-full bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm">
              Answers
            </li>
          </ol>
        </Container>
      </section>

      {/* 5 · Inside GroNiq: the features around one set of books (what is in the books) */}
      <section className="overflow-hidden bg-linear-to-b from-brand-50/70 to-white py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Inside GroNiq"
            title={
              <>
                Everything your accounts need, <span className="text-gradient">around one set of books.</span>
              </>
            }
            lead="Billing, GST, ledgers, reports, approvals and GroNiq AI share the same parties and ledgers, so you enter a figure once and every report agrees. Pick any point to see what it does."
          />
          <div className="mt-10">
            <LazyDemo name="featureOrbit" placeholder="min-h-[1100px] md:min-h-[1000px] lg:min-h-[620px]" />
          </div>
          <p className="mt-8 text-center">
            <ButtonLink href="/features" variant="secondary">
              See all features <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </p>
        </Container>
      </section>

      {/* 6 · Switch from Tally or Excel: answers "can we move?" right after the features */}
      <SwitchSection />

      {/* 7 · Meet GroNiq AI: try it (the equation above already explains it, so no repeat cards here) */}
      <IntelligencePanel id="deltaiq">
        <Container className="py-12 md:py-20">
          <SectionHeading
            night
            eyebrow="Meet GroNiq AI"
            title={
              <>
                Ask your books anything.{" "}
                <span className="text-gradient-night">Get the answer, the chart and the proof.</span>
              </>
            }
            lead="GroNiq AI lives inside GroNiq. Press Alt+K on any screen and ask the way you'd ask your accountant: typed or spoken, in your own words, even in Gujarati."
          />
          <div className="mt-10">
            <p className="mb-5 text-sm font-semibold tracking-[0.14em] text-sun-300 uppercase">
              Pick your role. Pick a question. Watch GroNiq AI answer.
            </p>
            <LazyDemo name="askLibrary" placeholder="min-h-[1270px] md:min-h-[1100px] lg:min-h-[650px]" />
          </div>
          <p className="mt-8 text-center">
            <ButtonLink href="/ai" variant="nightGhost">
              More about GroNiq AI <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </p>
        </Container>
      </IntelligencePanel>

      {/* 8 · Mobile experience: GroNiq on a phone and on WhatsApp */}
      <MobileExperience />

      {/* 9 · GST: how 2B matching works, in three steps and four outcomes (no sample figures) */}
      <GstSection />

      {/* 10 · Plan finder: a personal setup in four questions, and a demo request */}
      <section id="plan-finder" className="scroll-mt-24 py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Plan finder"
            title={
              <>
                Find your GroNiq setup <span className="text-gradient">in 30 seconds.</span>
              </>
            }
            lead="Answer four quick questions. See the plan, the modules to switch on and how Delta moves your data, then book a live demo built around it."
          />
          <div className="mt-10">
            <ExpandOnPhones label="Start the four questions" openOnHash="plan-finder">
              <LazyDemo name="planFinder" placeholder="min-h-[1500px] lg:min-h-[760px]" />
            </ExpandOnPhones>
          </div>
        </Container>
      </section>

      {/* 11 · FAQ */}
      <FaqSection groups={homeFaqGroups} lead="Everything people ask us about GroNiq and its AI, in one place." />

      {/* 12 · CTA */}
      <CtaBand source="home" />
    </>
  );
}
