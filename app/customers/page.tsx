import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHero, Proof } from "@/components/sections/blocks";
import { ClientMarquee } from "@/components/sections/client-marquee";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { results } from "@/content/site";
import { cn } from "@/lib/cn";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Customers & results",
  description:
    "Results from Delta Infosoft deployments: 50% faster month-end closing with iAccount, and outcomes from iERP and MyTime customers across Gujarat and India.",
  path: "/customers",
});

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers"
        title={
          <>
            250+ businesses. <span className="text-gradient">One local team.</span>
          </>
        }
        lead="Manufacturers, pump makers, EPC contractors and distributors run on Delta Infosoft software. Here's what changed for them."
      />
      <ClientMarquee />
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <Proof />
        </Container>
      </section>
      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="Before & after" title="Measured results" />
          <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs tracking-wide text-ink-500 uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold">Client / deployment</th>
                  <th className="px-6 py-4 font-semibold">Before Delta</th>
                  <th className="px-6 py-4 font-semibold">After</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr
                    key={r.client}
                    className={cn("border-t border-line", "highlight" in r && r.highlight && "bg-brand-50/60")}
                  >
                    <td className="px-6 py-4 font-semibold text-ink-900">{r.client}</td>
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
