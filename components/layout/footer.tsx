import { ArrowRight, CalendarCheck, IndianRupee, Mail, MapPin, MessageCircle, Phone, PlayCircle } from "lucide-react";
import Link from "next/link";
import { DeltaInfosoftLogo, Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/primitives";
import { footerColumns } from "@/content/nav";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      {/* Next-step cards (one primary) */}
      <div className="border-b border-line bg-white">
        <Container className="py-12">
          <p className="text-2xl font-bold tracking-tight text-ink-900">See GroNiq for yourself</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/sample-demo",
                icon: PlayCircle,
                t: "Try sample demo",
                d: "A working dashboard with dummy data. No sign-up.",
                primary: true,
              },
              {
                href: "/demo",
                icon: CalendarCheck,
                t: "Book a live demo",
                d: "With our team, in English, Hindi or Gujarati.",
              },
              { href: "/pricing", icon: IndianRupee, t: "See pricing", d: "Pay for the users and modules you need." },
              {
                href: site.whatsappHref,
                icon: MessageCircle,
                t: "WhatsApp an expert",
                d: "Quick questions, quick answers.",
                external: true,
              },
            ].map(({ href, icon: Icon, t, d, primary, external }) => (
              <li key={t}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={
                    primary
                      ? "fold flex h-full items-start gap-3 rounded-2xl bg-linear-to-br from-brand-600 to-ocean-700 p-5 text-white transition hover:brightness-110"
                      : "fold flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition hover:border-brand-300 hover:bg-white"
                  }
                >
                  <Icon
                    className={primary ? "mt-0.5 size-5 shrink-0" : "mt-0.5 size-5 shrink-0 text-brand-600"}
                    aria-hidden
                  />
                  <span>
                    <span className="flex items-center gap-1 font-semibold">
                      {t} <ArrowRight className="size-4" aria-hidden />
                    </span>
                    <span className={primary ? "mt-1 block text-sm text-brand-50" : "mt-1 block text-sm text-ink-600"}>
                      {d}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container className="pt-14 pb-28 lg:pb-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 lg:pr-8">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-600">
              GroNiq: GST-ready books with AI built in. Made, implemented and supported in Ahmedabad since{" "}
              {site.founded}.
            </p>
            <a
              href={site.deltaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2.5 hover:border-brand-300"
            >
              <span className="text-[11px] font-semibold tracking-[0.14em] text-ink-500 uppercase">A product of</span>
              <DeltaInfosoftLogo className="h-7 w-auto" />
            </a>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-line bg-white px-3 py-2 text-xs font-medium sm:py-1 text-ink-600 hover:border-brand-300 hover:text-brand-700"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <p className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">{col.title}</p>
              <ul className="mt-3 space-y-1 sm:mt-4 sm:space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 text-sm text-ink-700 hover:text-brand-700 sm:py-0">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">Talk to us</p>
            <ul className="mt-3 space-y-1 text-sm text-ink-700 sm:mt-4 sm:space-y-3">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 py-1.5 hover:text-brand-700 sm:py-0">
                  <Phone className="size-4 shrink-0 text-brand-600" aria-hidden /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 hover:text-brand-700 sm:py-0"
                >
                  <MessageCircle className="size-4 shrink-0 text-brand-600" aria-hidden /> WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 py-1.5 break-all hover:text-brand-700 sm:py-0"
                >
                  <Mail className="size-4 shrink-0 text-brand-600" aria-hidden /> {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Offices */}
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {site.offices.map((o) => (
            <li key={o.city} className="flex gap-3 rounded-2xl border border-line bg-white p-5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
              <p className="text-[13px] leading-relaxed text-ink-600">
                <span className="block font-semibold text-ink-900">
                  {o.city} · {o.label}
                </span>
                {o.address}
              </p>
            </li>
          ))}
        </ul>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.company} All rights reserved. Made in Ahmedabad, India.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacy" className="py-1.5 hover:text-brand-700 sm:py-0">
              Privacy
            </Link>
            <Link href="/terms" className="py-1.5 hover:text-brand-700 sm:py-0">
              Terms
            </Link>
            <a href={site.deltaUrl} className="py-1.5 hover:text-brand-700 sm:py-0" target="_blank" rel="noopener noreferrer">
              deltainfosoft.com ↗
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
