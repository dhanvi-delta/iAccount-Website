import { ArrowRight, Check } from "lucide-react";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, FaqList, GoLiveSteps, PageHero } from "@/components/sections/blocks";
import { KeyboardPlayground } from "@/components/signature/keyboard-playground";
import { Container, SectionHeading } from "@/components/ui/primitives";
import type { Faq } from "@/content/faqs";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Switch to iAccount from Tally, Excel or old software",
  description:
    "Move to iAccount with Delta's team: masters, ledgers, opening balances and open bills migrated, F-key shortcuts your accountants know, and training in English, Hindi or Gujarati.",
  path: "/switch-to-iaccount",
});

const faqs: Faq[] = [
  {
    q: "Will my accountants need to relearn everything?",
    a: "No. The common vouchers sit on familiar F-keys (F1 Cash Receipt, F2 Cash Payment, F3 Bank Receipt, F10 Bank Payment, F6 Contra), and every screen has a two-letter code. Training is hands-on, in English, Hindi or Gujarati.",
  },
  {
    q: "What do you migrate?",
    a: "Customer and vendor masters, the chart of accounts and ledgers, opening balances and open bills. The exact scope is agreed in the needs assessment.",
  },
  {
    q: "Can we keep using Tally for a while?",
    a: "Yes. Delta integrates with Tally where needed, so you can move at your own pace.",
  },
  {
    q: "How long does it take?",
    a: "It depends on your data and the modules you choose. Delta gives you a timeline after the needs assessment.",
  },
];

export default function SwitchPage() {
  return (
    <>
      <PageHero
        eyebrow="Switch to iAccount"
        title={
          <>
            Keep the speed you know. <span className="text-gradient">Gain the answers you don&apos;t have.</span>
          </>
        }
        lead="Moving from Tally, Excel or older software? Delta's team moves your data, trains your people and stays with you after go-live."
      />

      <section className="pb-20 sm:pb-28">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="fold rounded-3xl border border-line bg-white p-7">
            <p className="text-sm font-semibold tracking-wide text-ink-500 uppercase">What stays the same</p>
            <ul className="mt-5 space-y-3">
              {[
                "F-keys for the everyday vouchers",
                "Double-entry books your auditor understands",
                "Ledgers, groups and the reports you rely on",
                "Your own staff, now trained on iAccount",
              ].map((x) => (
                <li key={x} className="flex gap-3 text-ink-700">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-night-900 p-7 text-white">
            <p className="text-sm font-semibold tracking-wide text-mint-300 uppercase">What gets better</p>
            <ul className="mt-5 space-y-3">
              {[
                "DeltaIQ: ask your books, get answers with proof",
                "A live dashboard with “Needs attention” checks",
                "GSTR-2B matching against purchase bills",
                "4-level payment approvals and a full audit log",
                "One system with Inventory, Gate, CRM and more",
              ].map((x) => (
                <li key={x} className="flex gap-3 text-brand-100">
                  <ArrowRight className="mt-0.5 size-5 shrink-0 text-mint-400" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="The move" title="How Delta gets you live" />
          <div className="mt-12">
            <GoLiveSteps />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Feels familiar" title="Your accountants' fingers already know the way." />
          <div className="mt-12">
            <Island>
              <KeyboardPlayground />
            </Island>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading align="left" eyebrow="FAQ" title="Switching questions" />
          <FaqList faqs={faqs} />
        </Container>
        <JsonLd
          data={[
            faqLd(faqs),
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Switch to iAccount", path: "/switch-to-iaccount" },
            ]),
          ]}
        />
      </section>

      <CtaBand
        source="switch"
        title="Plan your move with our team."
        lead="Tell us what you use today. We'll show iAccount with your kind of data and plan the migration with you."
      />
    </>
  );
}
