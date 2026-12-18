"use client";

import { m, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, House, Menu, Phone, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-button";
import { buttonClass } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { companyMenu, featureMenu, industryMenu } from "@/content/nav";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";

type MenuId = "features" | "industries" | "company" | null;

/** Which top-level tab a page belongs to, so the current section is highlighted. */
const SECTION: Record<Exclude<MenuId, null>, (path: string) => boolean> = {
  features: (p) => p.startsWith("/features"),
  industries: (p) => p.startsWith("/industries"),
  company: (p) => ["/about", "/integrations", "/switch-to-groniq", "/contact", "/demo"].some((x) => p.startsWith(x)),
};

export function Header() {
  const [menu, setMenu] = useState<MenuId>(null);
  const pathname = usePathname() ?? "/";
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const openMenu = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(id);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };

  return (
    <header
      className={cn(
        // While the mobile menu is open the header (and the menu inside it) must sit above the floating buttons.
        "sticky top-0 border-b transition-colors duration-300",
        mobile ? "z-[60]" : "z-40",
        scrolled ? "border-line bg-white/85 backdrop-blur-xl" : "border-transparent bg-white",
      )}
    >
      <nav ref={navRef} aria-label="Main" className="flex h-16 w-full items-center gap-4 px-4 sm:px-6 lg:h-18 xl:gap-6">
        <Link href="/" className="shrink-0" aria-label="GroNiq, home" onClick={() => setMenu(null)}>
          <Logo />
        </Link>

        <ul className="mx-auto hidden items-center gap-0.5 lg:flex xl:gap-1">
          {/* Hidden while the GroNiq AI panel takes room on wide screens: the logo also goes home. */}
          <li className="assistant-hide">
            <NavLink href="/" active={pathname === "/"}>
              <House className="size-3.5" aria-hidden />
              Home
            </NavLink>
          </li>
          <DropTrigger
            id="features"
            label="Features"
            menu={menu}
            active={SECTION.features(pathname)}
            onOpen={openMenu}
            onLeave={scheduleClose}
          />
          <li>
            <NavLink href="/ai" active={pathname.startsWith("/ai")}>
              <Sparkles className="size-3.5 text-accent-600" aria-hidden />
              GroNiq AI
            </NavLink>
          </li>
          <DropTrigger
            id="industries"
            label="Industries"
            menu={menu}
            active={SECTION.industries(pathname)}
            onOpen={openMenu}
            onLeave={scheduleClose}
          />
          <li className="assistant-hide hidden xl:block">
            <NavLink href="/gst-tds" active={pathname.startsWith("/gst-tds")}>
              GST & TDS
            </NavLink>
          </li>
          <li>
            <NavLink href="/pricing" active={pathname.startsWith("/pricing")}>
              Pricing
            </NavLink>
          </li>
          <DropTrigger
            id="company"
            label="Company"
            menu={menu}
            active={SECTION.company(pathname)}
            onOpen={openMenu}
            onLeave={scheduleClose}
          />
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {site.signInUrl && (
            <a
              href={site.signInUrl}
              className="hidden px-3 text-sm font-semibold text-ink-700 hover:text-brand-700 sm:block"
            >
              Sign in
            </a>
          )}
          <Link
            href="/sample-demo"
            className={buttonClass("secondary", "sm", "assistant-hide hidden md:inline-flex lg:max-[1359px]:hidden")}
          >
            Try sample demo
          </Link>
          <Link href="/demo" className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            Book a live demo
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-ink-900 hover:bg-surface lg:hidden"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
            aria-expanded={mobile}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>

        {/* Desktop panels */}
        <AnimatePresence>
          {menu && (
            <m.div
              key={menu}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="absolute inset-x-0 top-full hidden lg:block"
              onMouseEnter={() => openMenu(menu)}
              onMouseLeave={scheduleClose}
            >
              <div className="mx-auto w-full max-w-7xl px-8">
                <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-24px_rgb(17_24_39/0.25)]">
                  {menu === "features" && <FeaturesPanel onNavigate={() => setMenu(null)} />}
                  {menu === "industries" && <IndustryPanel onNavigate={() => setMenu(null)} />}
                  {menu === "company" && <CompanyPanel onNavigate={() => setMenu(null)} />}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobile && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Logo compact />
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full hover:bg-surface"
                onClick={() => setMobile(false)}
                aria-label="Close menu"
                autoFocus
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobile(false)}
                aria-current={pathname === "/" ? "page" : undefined}
                className={cn(
                  "mb-2 flex items-center gap-2.5 rounded-xl px-3 py-3 text-lg font-semibold hover:bg-surface",
                  pathname === "/" ? "bg-brand-50 text-brand-700" : "text-ink-900",
                )}
              >
                <House className="size-5 text-brand-600" aria-hidden /> Home
              </Link>
              <MobileGroup
                title="Features"
                items={[
                  ...featureMenu.map((p) => ({ label: p.label, href: p.href })),
                  { label: "All features", href: "/features" },
                ]}
                onNavigate={() => setMobile(false)}
              />
              <MobileGroup
                title="Industries"
                items={industryMenu.map((p) => ({ label: p.label, href: p.href }))}
                onNavigate={() => setMobile(false)}
              />
              <MobileGroup title="Company" items={companyMenu} onNavigate={() => setMobile(false)} />
              <div className="mt-2 space-y-1 border-t border-line pt-4">
                {[
                  { label: "Sample demo", href: "/sample-demo" },
                  { label: "GroNiq AI", href: "/ai" },
                  { label: "GST & TDS", href: "/gst-tds" },
                  { label: "Pricing", href: "/pricing" },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobile(false)}
                    aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-3 py-3 text-lg font-semibold hover:bg-surface",
                      pathname.startsWith(l.href) ? "bg-brand-50 text-brand-700" : "text-ink-900",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-2 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <Link href="/demo" onClick={() => setMobile(false)} className={buttonClass("primary", "lg", "w-full")}>
                Book a live demo
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a href={site.phoneHref} className={buttonClass("secondary", "md", "w-full")}>
                  <Phone className="size-4 text-brand-600" aria-hidden /> Call us
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary", "md", "w-full")}
                >
                  <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14.5px] font-medium whitespace-nowrap transition-colors xl:px-3.5",
        active ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-brand-50 hover:text-brand-700",
      )}
    >
      {children}
    </Link>
  );
}

function DropTrigger({
  id,
  label,
  menu,
  active,
  onOpen,
  onLeave,
}: {
  id: Exclude<MenuId, null>;
  label: string;
  menu: MenuId;
  active?: boolean;
  onOpen: (id: MenuId) => void;
  onLeave: () => void;
}) {
  const open = menu === id;
  return (
    <li onMouseEnter={() => onOpen(id)} onMouseLeave={onLeave}>
      <button
        type="button"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          onOpen(open ? null : id);
        }}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] font-medium whitespace-nowrap transition-colors xl:px-3.5",
          open || active ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-brand-50 hover:text-brand-700",
        )}
      >
        {label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
    </li>
  );
}

/** The Features menu: every part of GroNiq, plus GroNiq AI. */
function FeaturesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_320px]">
      <div className="p-4">
        <ul className="grid grid-cols-2 gap-1">
          {featureMenu.map((p) => {
            const Icon = icons[p.icon];
            return (
              <li key={p.href}>
                <Link href={p.href} onClick={onNavigate} className="group flex gap-3 rounded-2xl p-3 hover:bg-brand-50">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand-100 bg-white text-brand-600 group-hover:border-brand-200">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-900">{p.label}</span>
                    <span className="mt-0.5 block text-[13px] text-ink-500">{p.description}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/features"
          onClick={onNavigate}
          className="mt-2 flex items-center justify-between rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-brand-700 hover:border-brand-200 hover:bg-brand-50"
        >
          All 19 modules on the Features page <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <Link
        href="/ai"
        onClick={onNavigate}
        className="dot-grid relative m-3 flex flex-col justify-end overflow-hidden rounded-2xl bg-night-900 p-6 text-white"
      >
        <span
          className="absolute -top-10 -right-10 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(251_193_77/0.35),transparent)]"
          aria-hidden
        />
        <Sparkles className="size-6 text-sun-400" aria-hidden />
        <span className="mt-4 text-lg font-semibold">Meet GroNiq AI</span>
        <span className="mt-1 text-sm text-brand-100/80">
          Ask your books anything. Get the answer, the chart and the report it came from.
        </span>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sun-300">
          See how it works <ArrowRight className="size-4" aria-hidden />
        </span>
      </Link>
    </div>
  );
}

function IndustryPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="grid grid-cols-3 gap-1 p-4">
      {industryMenu.map((p) => {
        const Icon = icons[p.icon];
        return (
          <li key={p.href}>
            <Link href={p.href} onClick={onNavigate} className="group flex gap-3 rounded-2xl p-3 hover:bg-brand-50">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink-900">{p.label}</span>
                <span className="mt-0.5 block text-[13px] text-ink-500">{p.description}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function CompanyPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_1.2fr] gap-4 p-4">
      <ul className="space-y-1">
        {companyMenu.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              onClick={onNavigate}
              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-900 hover:bg-brand-50"
            >
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="rounded-2xl bg-brand-50 p-5">
        <p className="text-sm font-semibold text-brand-800">Built in Ahmedabad since {site.founded}</p>
        <p className="mt-1 text-sm text-ink-600">
          GroNiq is made, implemented and supported by the same Delta Infosoft engineering team. Training in English,
          Hindi and Gujarati.
        </p>
        <a href={site.phoneHref} className="mt-3 inline-block text-sm font-semibold text-brand-700">
          Call {site.phone}
        </a>
      </div>
    </div>
  );
}

function MobileGroup({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  const pathname = usePathname() ?? "/";
  const here = items.some((i) => pathname === i.href);
  const [open, setOpen] = useState(here);
  return (
    <div className="border-b border-line py-1">
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-3 text-lg font-semibold text-ink-900"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {title}
        <ChevronDown className={cn("size-5 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <ul className="pb-2">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                onClick={onNavigate}
                aria-current={pathname === i.href ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-5 py-2 text-[15px] hover:bg-surface",
                  pathname === i.href ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-600",
                )}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
