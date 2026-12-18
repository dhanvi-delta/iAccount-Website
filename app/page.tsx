import { ArrowRight, Check, PlayCircle } from "lucide-react";
import { Island } from "@/components/island";
import { LazyDemo } from "@/components/lazy-demo";
import { CtaBand, FaqSection } from "@/components/sections/blocks";
import { AiEquation } from "@/components/sections/ai-blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { GstSection } from "@/components/sections/gst-section";
import { HeroAsk } from "@/components/sections/hero-ask";
import { HeroStage } from "@/components/sections/hero-stage";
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
      {/* 1 · Hero: the GroNiq mark come to life (shield, check, growth arrow), an ask bar that really answers, and the film */}
      <section className="relative overflow-hidden bg-night-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-56 -left-40 size-[48rem] animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.32),transparent)]" />
          <div className="absolute -top-24 right-[-10%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_156_192/0.25),transparent)]" />
          <div className="absolute top-[34rem] left-1/3 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(248_176_48/0.14),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          {/* The growth arrow from the mark, sweeping up behind the whole hero */}
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[52rem] w-full">
            <defs>
              <linearGradient id="hero-grow" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#18a8a8" stopOpacity="0" />
                <stop offset="0.5" stopColor="#18a8a8" stopOpacity="0.16" />
                <stop offset="1" stopColor="#249cc0" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <path
              d="M-80 880 C 420 860, 980 640, 1350 120 L 1384 150 C 1010 680, 440 900, -80 905 Z"
              fill="url(#hero-grow)"
            />
            <path d="M1300 92 L 1438 40 L 1414 186 Z" fill="#249cc0" fillOpacity="0.28" />
          </svg>
        </div>

        <Container className="relative pt-12 pb-12 md:pt-16 md:pb-16">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <Eyebrow night>GST-ready accounting + AI</Eyebrow>
              <h1 className="mt-6 text-[2.9rem] leading-[1.02] font-bold tracking-[-0.04em] sm:text-[4rem] xl:text-[4.6rem]">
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
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-brand-100/80 sm:text-xl">
                <strong className="font-semibold text-white">GroNiq</strong> runs your billing, GST and ledgers for
                Indian businesses. Then ask your books anything in plain words, in English, Hindi or Gujarati, and get
                the figure, a chart and the report behind it: calculated from your books, never guessed.
              </p>
              <div className="mt-8">
                <Island>
                  <HeroAsk align="left" />
                </Island>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href="/demo" size="lg">
                  Book a live demo <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href="/sample-demo" size="lg" variant="nightGhost">
                  Try sample demo
                </ButtonLink>
                <a
                  href="#product-film"
                  className="inline-flex h-12 items-center gap-2 px-2 font-semibold text-sun-300 hover:text-sun-400"
                >
                  <PlayCircle className="size-5" aria-hidden /> Watch the film
                </a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-100/75">
                {[
                  "GST, e-way bill & TDS ready",
                  "ClearTax filing partner",
                  "Built & supported in Ahmedabad since 2010",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-sun-400" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroStage />
          </div>

          <div id="product-film" className="relative mx-auto mt-16 max-w-6xl scroll-mt-24">
            <p className="mb-4 text-center text-sm font-semibold tracking-[0.16em] text-sun-300 uppercase">
              See GroNiq in 50 seconds
            </p>
            <div
              aria-hidden
              className="absolute -inset-x-10 -inset-y-8 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(24_168_168/0.35),transparent)] blur-2xl"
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
