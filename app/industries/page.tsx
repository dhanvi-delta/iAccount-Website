import { JsonLd } from "@/components/json-ld";
import { CtaBand, IndustriesGrid, PageHero } from "@/components/sections/blocks";
import { Container } from "@/components/ui/primitives";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries: accounting software for manufacturers, EPC and traders",
  description:
    "iAccount for manufacturing and engineering, pump makers, construction & EPC, trading & distribution, cold storage & solar, and education campuses.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Accounting shaped by <span className="text-gradient">how you actually work.</span>
          </>
        }
        lead="Since 2010, Delta Infosoft has built software for Indian manufacturers, contractors and distributors. iAccount brings that experience to your books."
      />
      <section className="pb-20 sm:pb-28">
        <Container>
          <IndustriesGrid />
        </Container>
      </section>
      <CtaBand source="industries" />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
    </>
  );
}
