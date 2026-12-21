import { ArrowRight, FileCheck2, FileUp, ReceiptText, ScrollText, ShieldCheck, Truck, Wallet } from "lucide-react";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { GstHeroArt } from "@/components/gst/gst-hero-art";
import { CtaBand, FaqSection } from "@/components/sections/blocks";
import { MotionBackground } from "@/components/sections/motion-background";
import { Gstr2bMatch } from "@/components/signature/gstr2b-match";
import { LedgerPosting } from "@/components/signature/ledger-posting";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/primitives";
import { gstFaqs } from "@/content/faqs";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GST & TDS accounting software: GSTR-1, 3B, 2B reconciliation",
  description:
    "GST-ready accounting from Delta Infosoft. GSTR-1 and GSTR-3B from your books, GSTR-2B reconciliation against purchase bills, e-way bill details on invoices, TDS reports, RCM register and MSME payments.",
  path: "/gst-tds",
});

export default function GstPage() {
  return (
    <>
      {/* Hero: the headline on the left, an animated picture of one invoice feeding every return on the right */}
      <section className="relative overflow-hidden">
        <MotionBackground />
        <Container className="relative grid grid-cols-1 items-center gap-10 py-10 md:py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-8 lg:py-20">
          <div>
            <Eyebrow icon={FileCheck2}>GST & TDS</Eyebrow>
            <h1 className="mt-6 text-4xl leading-[1.06] font-bold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-6xl">
              Compliance that comes <span className="text-gradient">straight from your books.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-600">
              GSTR-1, GSTR-3B, GSTR-2B reconciliation, e-way bill details, TDS, RCM and MSME supplier payments. No
              second software, no re‑typing.
            </p>
            <p className="mt-4 max-w-xl font-semibold text-ink-900">
              Post the invoice once. Every return is already prepared.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/demo" size="lg">
                Book a live demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/sample-demo" size="lg" variant="secondary" className="max-sm:hidden">
                Try sample demo
              </ButtonLink>
            </div>
          </div>
          <GstHeroArt className="max-w-[28rem] lg:max-w-[34rem]" />
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileCheck2,
                t: "GSTR-1 & GSTR-3B",
                d: "Built from posted sales and purchase vouchers, for the GSTIN and month you pick.",
              },
              {
                icon: FileUp,
                t: "GSTR-2B reconciliation",
                d: "Upload the portal JSON; GroNiq matches each supplier invoice with your purchase bills.",
              },
              {
                icon: Truck,
                t: "E-way bill details",
                d: "Captured on the sales invoice, with a count of invoices still pending.",
              },
              {
                icon: ReceiptText,
                t: "TDS reports",
                d: "TDS Report and TDS on Earlier Bills, ready for your returns.",
              },
              { icon: ScrollText, t: "RCM register", d: "Reverse-charge purchases in their own register." },
              {
                icon: Wallet,
                t: "MSME supplier payments",
                d: "See what is due to MSME suppliers, and the payment cycle for every vendor.",
              },
            ].map(({ icon: Icon, t, d }) => (
              <li
                key={t}
                className="fold group rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_20px_40px_-28px_rgb(11_125_137/0.5)]"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-lg font-semibold text-ink-900">{t}</p>
                <p className="mt-1.5 text-sm text-ink-600">{d}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-ink-700">
            {["ClearTax is our GST & e-invoice filing partner", "Built and supported in Ahmedabad since 2010"].map(
              (t) => (
                <li key={t} className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-accent-600" aria-hidden /> {t}
                </li>
              ),
            )}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-12 md:py-20">
        <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="GSTR-2B"
              title="Know before you claim."
              lead="Find out which suppliers billed you but haven't filed, which bills are missing in your books and where amounts differ, every month."
            />
            <ol className="mt-8 space-y-4">
              {[
                "Download GSTR-2B JSON from the GST portal",
                "Upload it in GroNiq",
                "Review Matched, Differs and Missing",
                "Fix the bills, then file with confidence",
              ].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-ink-700">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <Island>
            <Gstr2bMatch />
          </Island>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Output GST, automatically"
            title="One invoice. Every GST ledger updated."
            lead="Output GST is posted with the sale, so GSTR-1 and your GST position are always current."
          />
          <div className="mt-12">
            <Island>
              <LedgerPosting />
            </Island>
          </div>
        </Container>
      </section>

      <FaqSection
        className="bg-surface"
        title="GST & TDS questions"
        lead="Delta Infosoft works with ClearTax as its GST and e-invoice filing partner."
        groups={[{ label: "GST & TDS", faqs: gstFaqs }]}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "GST & TDS", path: "/gst-tds" },
        ])}
      />

      <CtaBand source="gst" title="Make next month's GST the easiest yet." />
    </>
  );
}
