import { ArrowRight, BookOpenCheck, Eye, History, Lock, Mic, ShieldCheck, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { OpenDeltaIQButton } from "@/components/layout/deltaiq-launcher";
import { CtaBand, FaqSection } from "@/components/sections/blocks";
import { AiEquation, AiTopics } from "@/components/sections/ai-blocks";
import { HeroArt } from "@/components/sections/hero-art";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { LazyDemo } from "@/components/lazy-demo";
import { Coin } from "@/components/ui/coin";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, Keycap, SectionHeading } from "@/components/ui/primitives";
import { aiFaqs } from "@/content/faqs";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GroNiq AI: AI assistant for your accounts",
  description:
    "GroNiq AI is the AI built into GroNiq. Ask your books in plain words, by text or voice, and get figures, charts and a link to the source report. Read-only and within each user's rights.",
  path: "/ai",
});

export default function AiPage() {
  return (
    <>
      <section className="dot-grid relative overflow-hidden bg-night-900 text-white">
        <div
          aria-hidden
          className="absolute -top-40 left-1/4 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(24_168_168/0.32),transparent)]"
        />
        <div
          aria-hidden
          className="absolute right-0 bottom-0 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(251_193_77/0.2),transparent)]"
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 py-10 md:py-16 lg:grid-cols-[1fr_1fr] lg:py-24">
          <div>
            <Eyebrow night>GroNiq AI · the AI inside GroNiq</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl">
              Accounting that <span className="text-gradient-night">answers back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/80">
              Ask your books a question the way you&apos;d ask your accountant. GroNiq AI reads the same reports you can
              open and replies with the figure, a chart, a table and a link to the source.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/demo" variant="night" size="lg">
                See it on your numbers <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <OpenDeltaIQButton className="inline-flex h-13 items-center gap-2 rounded-full border border-white/20 px-6 font-semibold text-white hover:bg-white/10">
                Open the demo{" "}
                <Keycap size="sm" className="border-white/20 border-b-white/30 bg-white/10 text-white">
                  Alt+K
                </Keycap>
              </OpenDeltaIQButton>
            </div>
          </div>
          <HeroArt>
            <DeltaIQChat variant="hero" />
          </HeroArt>
        </Container>
      </section>

      {/* Books + AI = Answers */}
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
          <div className="mt-12">
            <AiEquation />
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Trust first"
            title="An AI your auditor would approve of."
            lead="GroNiq AI was built for finance teams, where a wrong number is worse than no number. Four rules shape every answer."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                t: "It only reads",
                d: "GroNiq AI never enters, edits or deletes anything. Posting and approving stay with your people.",
              },
              {
                icon: ShieldCheck,
                t: "Within your rights",
                d: "It answers only from reports the person asking is allowed to open. Role rights apply to the AI too.",
              },
              {
                icon: Eye,
                t: "It shows its work",
                d: "Every answer links to its source report, so anyone can open the screen and see the same figures.",
              },
              {
                icon: History,
                t: "Chats are kept",
                d: "Recent chats are saved, so you can pick up a thread, search past questions and see what was asked.",
              },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="fold rounded-3xl border border-line bg-white p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-accent-50 text-accent-700">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-lg font-semibold text-ink-900">{t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="From your question to a checked answer, in seconds." />
          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              {
                icon: Mic,
                t: "You ask",
                d: "Type, or tap the mic and speak. Alt+K opens GroNiq AI on any GroNiq screen.",
              },
              {
                icon: Sparkles,
                t: "It picks the report",
                d: "GroNiq AI works out which report answers the question: Ledger Ageing, P&L, Sales Register and more.",
              },
              {
                icon: ShieldCheck,
                t: "It reads within your rights",
                d: "Only data your role can see, for the company and year you're in.",
              },
              {
                icon: BookOpenCheck,
                t: "You get the answer + proof",
                d: "Summary, figures, chart, table, Copy and Excel, and a link to open the report.",
              },
            ].map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="fold relative rounded-3xl border border-line bg-white p-6">
                <span className="flex items-center gap-3">
                  <Coin size="md">{i + 1}</Coin>
                  <Icon className="size-6 text-brand-600" aria-hidden />
                </span>
                <p className="mt-3 font-semibold text-ink-900">{t}</p>
                <p className="mt-1.5 text-sm text-ink-600">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What you can ask about */}
      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="What you can ask"
            title={
              <>
                If your books know it, <span className="text-gradient">GroNiq AI can tell you.</span>
              </>
            }
            lead="Ask about money owed, payables, sales, purchases, cash, profit, GST, branches and stock. Every answer comes from GroNiq's own reports."
          />
          <div className="mt-10">
            <AiTopics />
          </div>
        </Container>
      </section>

      {/* Question library */}
      <IntelligencePanel>
        <Container className="py-12 md:py-20">
          <SectionHeading
            night
            eyebrow="Question library"
            title={
              <>
                Pick your role. <span className="text-gradient-night">Ask like you talk.</span>
              </>
            }
            lead="Owners, finance heads, accountants and sales heads ask different things. Try their questions on sample books."
          />
          <div className="mt-10">
            <LazyDemo name="askLibrary" placeholder="min-h-[1270px] md:min-h-[1100px] lg:min-h-[650px]" />
          </div>
        </Container>
      </IntelligencePanel>

      {/* Plan finder */}
      <section id="plan-finder" className="scroll-mt-24 py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Plan finder"
            title={
              <>
                What would GroNiq AI do <span className="text-gradient">for your business?</span>
              </>
            }
            lead="Answer four quick questions to see your GroNiq setup and the questions GroNiq AI would answer for you, then book a live demo built around it."
          />
          <div className="mt-10">
            <LazyDemo name="planFinder" placeholder="min-h-[1500px] lg:min-h-[760px]" />
          </div>
        </Container>
      </section>

      <FaqSection title="About GroNiq AI" groups={[{ label: "GroNiq AI", faqs: aiFaqs }]} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "GroNiq AI", path: "/ai" },
        ])}
      />

      <CtaBand source="ai" title="Ask your own books a question." />
    </>
  );
}
