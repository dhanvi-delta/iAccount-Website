import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHero, Proof } from "@/components/sections/blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { exampleResults } from "@/content/site";
import { cn } from "@/lib/cn";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Customers & results",
  description:
    "What changes when your accounts answer back: illustrative examples of Delta iAccount + DeltaIQ, built on dummy data for an invented company.",
  path: "/customers",
});

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers"
        title={
          <>
            What changes when <span className="text-gradient">your books answer back.</span>
          </>
        }
        lead="The examples on this page use dummy data for an invented company. Real customer stories are shared on a call, with each customer's permission."
      />
      <ClientMarquee />
      <section className="py-12 md:py-20">
        <Container>
          <Proof />
        </Container>
      </section>
      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Before & after"
            title="Example results"
            lead="Illustrative, for the dummy company Kesar Demo Industries. Not measured at a real customer."
          />
          <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs tracking-wide text-ink-500 uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold">Area</th>
                  <th className="px-6 py-4 font-semibold">Before</th>
                  <th className="px-6 py-4 font-semibold">After</th>
                </tr>
              </thead>
              <tbody>
                {exampleResults.map((r) => (
                  <tr
                    key={r.area}
                    className={cn("border-t border-line", "highlight" in r && r.highlight && "bg-brand-50/60")}
                  >
                    <td className="px-6 py-4 font-semibold text-ink-900">{r.area}</td>
                    <td className="px-6 py-4 text-ink-600">{r.before}</td>
                    <td className="px-6 py-4 font-medium text-leaf-700">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
      <CtaBand source="customers" title="Become our next success story." />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Customers", path: "/customers" },
        ])}
      />
    </>
  );
}
