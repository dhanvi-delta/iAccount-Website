"use client";

import { m, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { companyMenu, industryMenu, productMenu } from "@/content/nav";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";

type MenuId = "product" | "industries" | "company" | null;

export function Header() {
  const [menu, setMenu] = useState<MenuId>(null);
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
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-line bg-white/85 backdrop-blur-xl" : "border-transparent bg-white",
      )}
    >
      <nav
        ref={navRef}
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-480 items-center gap-6 px-4 sm:px-6 lg:h-18 lg:px-8 xl:px-10"
      >
        <Link href="/" className="shrink-0" aria-label="iAccount home" onClick={() => setMenu(null)}>
          <Logo />
        </Link>

        <ul className="mx-auto hidden items-center gap-1 lg:flex">
          <DropTrigger id="product" label="Product" menu={menu} onOpen={openMenu} onLeave={scheduleClose} />
          <li>
            <NavLink href="/ai">
              <Sparkles className="size-3.5 text-leaf-600" aria-hidden />
              DeltaIQ AI
            </NavLink>
          </li>
          <DropTrigger id="industries" label="Industries" menu={menu} onOpen={openMenu} onLeave={scheduleClose} />
          <li className="hidden xl:block">
            <NavLink href="/gst-tds">GST & TDS</NavLink>
          </li>
          <li>
            <NavLink href="/pricing">Pricing</NavLink>
          </li>
          <DropTrigger id="company" label="Company" menu={menu} onOpen={openMenu} onLeave={scheduleClose} />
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
          <Link href="/free-demo" className={buttonClass("secondary", "sm", "hidden md:inline-flex")}>
            Free demo
          </Link>
          <Link href="/demo" className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            Book a demo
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
              <div className="mx-auto w-full max-w-480 px-8 xl:px-10">
                <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-24px_rgb(17_24_39/0.25)]">
                  {menu === "product" && <ProductPanel onNavigate={() => setMenu(null)} />}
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
              <MobileGroup
                title="Product"
                items={productMenu.map((p) => ({ label: p.label, href: p.href }))}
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
                  { label: "Free demo", href: "/free-demo" },
                  { label: "DeltaIQ AI", href: "/ai" },
                  { label: "GST & TDS", href: "/gst-tds" },
                  { label: "Pricing", href: "/pricing" },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobile(false)}
                    className="block rounded-xl px-3 py-3 text-lg font-semibold text-ink-900 hover:bg-surface"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-line p-5">
              <Link href="/demo" onClick={() => setMobile(false)} className={buttonClass("primary", "lg", "w-full")}>
                Book a free demo
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14.5px] font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
    >
      {children}
    </Link>
  );
}

function DropTrigger({
  id,
  label,
  menu,
  onOpen,
  onLeave,
}: {
  id: Exclude<MenuId, null>;
  label: string;
  menu: MenuId;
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
          "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
          open ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-brand-50 hover:text-brand-700",
        )}
      >
        {label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
    </li>
  );
}

function ProductPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_320px]">
      <ul className="grid grid-cols-2 gap-1 p-4">
        {productMenu.map((p) => {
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
        href="/ai"
        onClick={onNavigate}
        className="dot-grid relative m-3 flex flex-col justify-end overflow-hidden rounded-2xl bg-night-900 p-6 text-white"
      >
        <span
          className="absolute -top-10 -right-10 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(143_203_110/0.35),transparent)]"
          aria-hidden
        />
        <Sparkles className="size-6 text-mint-400" aria-hidden />
        <span className="mt-4 text-lg font-semibold">Meet DeltaIQ</span>
        <span className="mt-1 text-sm text-brand-100/80">
          Ask your books anything. Get the answer, the chart and the report it came from.
        </span>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-mint-300">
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
          iAccount is made, implemented and supported by the same Delta Infosoft engineering team. Training in English,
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
  const [open, setOpen] = useState(false);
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
                className="block rounded-lg px-5 py-2 text-[15px] text-ink-600 hover:bg-surface"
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
