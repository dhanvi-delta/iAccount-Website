import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { DemoForm } from "@/components/sections/demo-form";
import { PageHero } from "@/components/sections/blocks";
import { Container } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Delta Infosoft",
  description:
    "Call +91 79 4037 1010, email info@deltainfosoft.com or WhatsApp Delta Infosoft. Offices in Ahmedabad, Palanpur and Jaipur.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the people who build iAccount."
        lead="Sales, support or a quick question: reach our Ahmedabad team directly."
      />
      <section className="pb-20 sm:pb-28">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {[
              { icon: Phone, t: "Call", v: site.phone, href: site.phoneHref },
              { icon: MessageCircle, t: "WhatsApp", v: site.whatsapp, href: site.whatsappHref },
              { icon: Mail, t: "Email", v: site.email, href: `mailto:${site.email}` },
            ].map(({ icon: Icon, t, v, href }) => (
              <a
                key={t}
                href={href}
                target={t === "WhatsApp" ? "_blank" : undefined}
                rel={t === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5 transition hover:border-brand-300"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-ink-500">{t}</span>
                  <span className="block text-lg font-semibold text-ink-900">{v}</span>
                </span>
              </a>
            ))}
            {site.offices.map((o) => (
              <div key={o.city} className="flex gap-4 rounded-3xl border border-line bg-surface p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />
                <p className="text-sm text-ink-600">
                  <span className="block font-semibold text-ink-900">
                    {o.city} · {o.label}
                  </span>
                  {o.address}
                </p>
              </div>
            ))}
          </div>
          <div className="fold rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgb(17_24_39/0.35)] sm:p-8">
            <p className="text-xl font-semibold text-ink-900">Send us a message</p>
            <p className="mt-1 mb-6 text-sm text-ink-500">We&apos;ll get back to you by phone or email.</p>
            <DemoForm variant="full" source="contact-page" />
          </div>
        </Container>
      </section>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
