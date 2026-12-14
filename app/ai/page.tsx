import { ArrowRight, BookOpenCheck, Eye, History, Lock, Mic, ShieldCheck, Sparkles } from "lucide-react";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { OpenDeltaIQButton } from "@/components/layout/deltaiq-launcher";
import { CtaBand, FaqList } from "@/components/sections/blocks";
import { AiTopics } from "@/components/sections/ai-blocks";
import { HeroArt } from "@/components/sections/hero-art";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { LazyDemo } from "@/components/lazy-demo";
import { Coin } from "@/components/ui/coin";
import { DeltaIQChat } from "@/components/signature/deltaiq-chat";
import { SelfCheckingBooks } from "@/components/signature/self-checking-books";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, Keycap, SectionHeading } from "@/components/ui/primitives";
import { aiFaqs } from "@/content/faqs";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "DeltaIQ: AI assistant for your accounts",
  description:
    "DeltaIQ is the AI built into Delta iAccount. Ask your books in plain words, by text or voice, and get figures, charts and a link to the source report. Read-only and within each user's rights.",
  path: "/ai",
});

export default function AiPage() {
  return (
    <>
      <section className="dot-grid relative overflow-hidden bg-night-900 text-white">
        <div
          aria-hidden
          className="absolute -top-40 left-1/4 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(26_171_171/0.32),transparent)]"
        />
        <div
          aria-hidden
          className="absolute right-0 bottom-0 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(143_203_110/0.2),transparent)]"
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:py-24">
          <div>
            <Eyebrow night>DeltaIQ · the AI inside Delta iAccount</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl">
              Accounting that <span className="text-gradient-night">answers back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/80">
              Ask your books a question the way you&apos;d ask your accountant. DeltaIQ reads the same reports you can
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

      {/* Principles */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Trust first"
            title="An AI your auditor would approve of."
            lead="DeltaIQ was built for finance teams, where a wrong number is worse than no number. Four rules shape every answer."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                t: "It only reads",
                d: "DeltaIQ never enters, edits or deletes anything. Posting and approving stay with your people.",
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
                <span className="grid size-11 place-items-center rounded-2xl bg-leaf-50 text-leaf-700">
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
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How it works" title="From your question to a checked answer, in seconds." />
          <ol className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              {
                icon: Mic,
                t: "You ask",
                d: "Type, or tap the mic and speak. Alt+K opens DeltaIQ on any iAccount screen.",
              },
              {
                icon: Sparkles,
                t: "It picks the report",
                d: "DeltaIQ works out which report answers the question: Ledger Ageing, P&L, Sales Register and more.",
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
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What you can ask"
            title={
              <>
                If your books know it, <span className="text-gradient">DeltaIQ can tell you.</span>
              </>
            }
            lead="Ask about money owed, payables, sales, purchases, cash, profit, GST, branches and stock. Every answer comes from iAccount's own reports."
          />
          <div className="mt-14">
            <AiTopics />
          </div>
        </Container>
      </section>

      {/* Question library */}
      <IntelligencePanel>
        <Container className="py-20 sm:py-28">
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
          <div className="mt-14">
            <LazyDemo name="askLibrary" placeholder="min-h-[1270px] md:min-h-[1100px] lg:min-h-[650px]" />
          </div>
        </Container>
      </IntelligencePanel>

      {/* Seven clicks */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Why it matters"
            title={
              <>
                Seven clicks, <span className="text-gradient">or one question.</span>
              </>
            }
            lead="The report is still there when you want it. DeltaIQ just gets you to the answer first."
          />
          <div className="mt-14">
            <LazyDemo name="clicks" placeholder="min-h-[820px] lg:min-h-[530px]" />
          </div>
        </Container>
      </section>

      <IntelligencePanel>
        <Container className="py-20 sm:py-28">
          <SectionHeading
            night
            eyebrow="Beyond questions"
            title={
              <>
                The books also <span className="text-gradient-night">speak up first.</span>
              </>
            }
            lead="iAccount's Needs attention panel finds problems before you ask: a Balance Sheet that does not tally, receipts not applied, invoices missing e-way details."
          />
          <div className="mt-14">
            <Island>
              <SelfCheckingBooks />
            </Island>
          </div>
        </Container>
      </IntelligencePanel>

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading align="left" eyebrow="FAQ" title="About DeltaIQ" />
          <FaqList faqs={aiFaqs} />
        </Container>
        <JsonLd
          data={[
            faqLd(aiFaqs),
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "DeltaIQ AI", path: "/ai" },
            ]),
          ]}
        />
      </section>

      <CtaBand source="ai" title="Ask your own books a question." />
    </>
  );
}
