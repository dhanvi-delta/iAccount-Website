import { Island } from "@/components/island";
import { JsonLd } from "@/components/json-ld";
import { LazyDemo } from "@/components/lazy-demo";
import { CtaBand, GoLiveSteps, PageHero } from "@/components/sections/blocks";
import { StatsBand } from "@/components/sections/stats-band";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Delta Infosoft",
  description:
    "Delta Infosoft Pvt. Ltd. builds ERP, CRM, HR and accounting software in Ahmedabad since 2010: 400+ projects, 250+ clients, offices in Ahmedabad, Palanpur and Jaipur.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built in Ahmedabad. <span className="text-gradient">Since {site.founded}.</span>
          </>
        }
        lead="Delta Infosoft builds ERP, CRM, HR and accounting software for Indian manufacturers, EPC contractors, traders and distributors, and implements it with its own engineers."
      >
        <div className="mx-auto max-w-4xl">
          <Island>
            <StatsBand />
          </Island>
        </div>
      </PageHero>

      <section className="bg-surface py-12 md:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="What we believe"
            title="Software should fit the business, not the other way round."
          />
          <div className="space-y-5 text-lg leading-relaxed text-ink-600">
            <p>
              Our flagship, Delta iERP, brings production, inventory, purchase, sales, accounts and HR into one system.
              GroNiq is its accounting heart, and works just as well on its own.
            </p>
            <p>
              We customise forms, approvals and reports around how your teams already work, and we support you directly,
              from the same team that writes the code. Training happens in English, Hindi and Gujarati.
            </p>
            <p>
              With GroNiq AI, we&apos;re bringing AI into the books carefully: read-only, within each person&apos;s
              rights, and always showing where an answer came from.
            </p>
          </div>
        </Container>
      </section>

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

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Partners" title="Working with the platforms you trust" />
          <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            {site.partners.map((p) => (
              <li key={p.name} className="fold rounded-3xl border border-line bg-white p-6 text-center">
                <p className="text-xl font-bold text-ink-900">{p.name}</p>
                <p className="mt-1 text-sm text-ink-600">{p.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="How we work" title="From first call to long-term support" />
          <div className="mt-12">
            <GoLiveSteps />
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading eyebrow="Offices" title="Come and see us" />
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {site.offices.map((o) => (
              <li key={o.city} className="fold rounded-3xl border border-line bg-white p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-brand-600 uppercase">{o.label}</p>
                <p className="mt-1 text-xl font-bold text-ink-900">{o.city}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{o.address}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand source="about" />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
