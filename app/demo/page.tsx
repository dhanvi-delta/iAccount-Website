import { CalendarCheck, MonitorPlay, PhoneCall } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { MotionBackground } from "@/components/sections/motion-background";
import { DemoForm } from "@/components/sections/demo-form";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a live demo",
  description:
    "See GroNiq and its AI on a company like yours. A live demo in English, Hindi or Gujarati with Delta Infosoft's team, free of charge.",
  path: "/demo",
});

export default function DemoPage() {
  return (
    <section className="relative overflow-hidden">
      <MotionBackground />
      <Container className="relative grid grid-cols-1 gap-12 py-10 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        <div>
          <Eyebrow>Live demo</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-ink-900 sm:text-5xl">
            See GroNiq + AI <span className="text-gradient">on a business like yours.</span>
          </h1>
          <p className="mt-5 text-lg text-ink-600">
            A live walkthrough with Delta&apos;s team, in English, Hindi or Gujarati. Bring your questions, and your
            toughest month-end.
          </p>
          <ol className="mt-10 space-y-6">
            {[
              {
                icon: PhoneCall,
                t: "We call you",
                d: "A short call to understand your business, volumes and what you use today.",
              },
              {
                icon: MonitorPlay,
                t: "Live demo",
                d: "GroNiq and its AI on sample data close to your industry. Ask anything.",
              },
              { icon: CalendarCheck, t: "Clear plan & quote", d: "Modules, migration and a timeline, in writing." },
            ].map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-ink-900">
                    {i + 1}. {t}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-600">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-ink-600">
            Prefer to talk now? Call{" "}
            <a className="font-semibold text-brand-700" href={site.phoneHref}>
              {site.phone}
            </a>{" "}
            or{" "}
            <a
              className="font-semibold text-brand-700"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
            .
          </p>
        </div>
        <div className="fold rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgb(17_24_39/0.35)] sm:p-8">
          <p className="text-xl font-semibold text-ink-900">Tell us about your business</p>
          <p className="mt-1 mb-6 text-sm text-ink-500">Fields marked * are required.</p>
          <DemoForm variant="full" source="demo-page" />
        </div>
      </Container>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Book a live demo", path: "/demo" },
        ])}
      />
    </section>
  );
}
