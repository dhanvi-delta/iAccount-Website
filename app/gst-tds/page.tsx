import { Check, FileCheck2, FileUp, ReceiptText, ScrollText, Truck, Wallet } from "lucide-react";
import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, FaqList, PageHero } from "@/components/sections/blocks";
import { Gstr2bMatch } from "@/components/signature/gstr2b-match";
import { LedgerPosting } from "@/components/signature/ledger-posting";
import { Container, SectionHeading } from "@/components/ui/primitives";
import type { Faq } from "@/content/faqs";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GST & TDS accounting software: GSTR-1, 3B, 2B reconciliation",
  description:
    "GST-ready accounting from Delta Infosoft. GSTR-1 and GSTR-3B from your books, GSTR-2B reconciliation against purchase bills, e-way bill details on invoices, TDS reports, RCM register and MSME payments.",
  path: "/gst-tds",
});

const faqs: Faq[] = [
  {
    q: "How does GSTR-2B reconciliation work in iAccount?",
    a: "On the GST portal go to Returns → GSTR-2B, pick the month and download the JSON file. Upload it in iAccount and it is matched against your purchase bills, so you can see what matches, what differs and what is missing.",
  },
  {
    q: "Are GSTR-1 and GSTR-3B prepared from my books?",
    a: "Yes. GSTR-1 and GSTR-3B are reports in iAccount built from your posted vouchers, so there is no separate data entry.",
  },
  {
    q: "Does iAccount handle e-way bills?",
    a: "Sales invoices carry e-way bill details, and the invoice list shows which invoices over the limit still need them.",
  },
  {
    q: "What about filing?",
    a: "Delta works with ClearTax, its GST and e-invoice filing partner, to connect filing with your books.",
  },
  {
    q: "Can I track TDS?",
    a: "Yes. iAccount has a TDS Report and a TDS on Earlier Bills report.",
  },
];

export default function GstPage() {
  return (
    <>
      <PageHero
        eyebrow="GST & TDS"
        title={
          <>
            Compliance that comes <span className="text-gradient">straight from your books.</span>
          </>
        }
        lead="GSTR-1, GSTR-3B, GSTR-2B reconciliation, e-way bill details, TDS, RCM and MSME supplier payments. No second software, no re-typing."
      />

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
                d: "Upload the portal JSON; iAccount matches each supplier invoice with your purchase bills.",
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
              <li key={t} className="fold rounded-3xl border border-line bg-white p-6">
                <Icon className="size-6 text-brand-600" aria-hidden />
                <p className="mt-4 text-lg font-semibold text-ink-900">{t}</p>
                <p className="mt-1.5 text-sm text-ink-600">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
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
                "Upload it in iAccount",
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

      <section className="py-20 sm:py-28">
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

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="GST & TDS questions" />
            <p className="mt-6 flex gap-2 text-sm text-ink-600">
              <Check className="size-4 shrink-0 text-leaf-600" aria-hidden />
              Delta Infosoft works with ClearTax as its GST and e-invoice filing partner.
            </p>
          </div>
          <FaqList faqs={faqs} />
        </Container>
        <JsonLd
          data={[
            faqLd(faqs),
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "GST & TDS", path: "/gst-tds" },
            ]),
          ]}
        />
      </section>

      <CtaBand source="gst" title="Make next month's GST the easiest yet." />
    </>
  );
}
