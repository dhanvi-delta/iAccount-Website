import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { IntelligencePanel } from "@/components/sections/intelligence";
import { EcosystemOrbit, FlowIntoBooks } from "@/components/signature/ecosystem-orbit";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Integrations: Delta iERP, ClearTax, Tally, Zoho and WhatsApp",
  description:
    "iAccount works alone or at the centre of Delta iERP: Inventory, Gate, Vendor Portal, PPC, CRM, Proniq, MyTime and TrackoniQ. Plus ClearTax, Tally, Zoho, WhatsApp and biometric devices.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title={
          <>
            Enter it once. <span className="text-gradient">It lands in the books.</span>
          </>
        }
        lead="iAccount shares one set of items, parties and ledgers with every Delta module, and connects to the tools Indian businesses already use."
      />
      <section className="pb-20 sm:pb-28">
        <Container>
          <Island>
            <EcosystemOrbit />
          </Island>
        </Container>
      </section>

      <IntelligencePanel>
        <Container className="grid grid-cols-1 items-center gap-12 py-12 sm:py-16 lg:py-20 lg:grid-cols-2">
          <SectionHeading
            night
            align="left"
            eyebrow="One flow"
            title="Purchase, stock, sales and accounts in one system."
            lead="The bill matches what the store received, because orders, receipts and invoices share the same items, parties and ledgers."
          />
          <FlowIntoBooks />
        </Container>
      </IntelligencePanel>

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="Partners & connections" title="Works with your ecosystem" />
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ...site.partners.map((p) => ({ n: p.name, d: p.role })),
              { n: "Tally", d: "Two-way sync with Tally where you still need it." },
              { n: "Biometric devices", d: "Attendance from biometric machines into MyTime." },
            ].map((p) => (
              <li key={p.n} className="fold rounded-3xl border border-line bg-white p-6">
                <p className="text-lg font-semibold text-ink-900">{p.n}</p>
                <p className="mt-1 text-sm text-ink-600">{p.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-ink-500">
            Need something else connected? Delta&apos;s engineers build custom integrations as part of implementation.
          </p>
        </Container>
      </section>
      <CtaBand source="integrations" />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Integrations", path: "/integrations" },
        ])}
      />
    </>
  );
}
