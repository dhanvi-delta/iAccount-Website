import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { DeltaInfosoftLogo, Logo, Mark } from "@/components/ui/logo";
import { footerColumns } from "@/content/nav";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-28 sm:px-8 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-600">
              GST-ready books by Delta iAccount. Answers by DeltaIQ AI. Made, implemented and supported in Ahmedabad
              since {site.founded}. Part of the Delta iERP family.
            </p>
            <a
              href={site.deltaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2.5 hover:border-brand-300"
            >
              <span className="text-[11px] font-semibold tracking-[0.14em] text-ink-500 uppercase">A product of</span>
              <DeltaInfosoftLogo className="h-7 w-auto" />
            </a>
            <ul className="mt-6 space-y-2.5 text-sm text-ink-700">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-brand-700">
                  <Phone className="size-4 text-brand-600" aria-hidden /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-brand-700">
                  <Mail className="size-4 text-brand-600" aria-hidden /> {site.email}
                </a>
              </li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-600 hover:border-brand-300 hover:text-brand-700"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-ink-700 hover:text-brand-700">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-line pt-10 md:grid-cols-3">
          {site.offices.map((o) => (
            <div key={o.city} className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
              <p className="text-[13px] leading-relaxed text-ink-600">
                <span className="font-semibold text-ink-900">
                  {o.city} · {o.label}
                </span>
                <br />
                {o.address}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.company}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-brand-700">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-brand-700">
              Terms
            </Link>
            <a href={site.deltaUrl} className="hover:text-brand-700" target="_blank" rel="noopener noreferrer">
              deltainfosoft.com ↗
            </a>
          </div>
        </div>
      </div>
      <Mark
        className="pointer-events-none absolute -right-16 -bottom-24 h-96 w-auto opacity-[0.07] select-none"
        sizes="320px"
      />
    </footer>
  );
}
