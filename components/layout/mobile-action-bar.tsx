"use client";

import { ArrowRight, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDeltaIQ } from "@/components/layout/deltaiq-launcher";
import { WhatsAppIcon } from "@/components/layout/whatsapp-button";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Pages that are themselves the demo form: the bar offers a call instead of "Book a live demo". */
const FORM_PAGES = ["/demo", "/contact"];

/**
 * Phones only (below 640px): one bar at the bottom with GroNiq AI, WhatsApp and the main call to
 * action, instead of two round buttons covering the corners of the page. It moves out of the way
 * while the visitor scrolls down to read or types in a form, and comes back when they scroll up.
 */
export function MobileActionBar() {
  const { open, isOpen } = useDeltaIQ();
  const pathname = usePathname() ?? "/";
  const [hidden, setHidden] = useState(false);
  const [typing, setTyping] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const nearEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
        if (y < 120 || nearEnd) setHidden(false);
        else if (y > lastY.current + 8) setHidden(true);
        else if (y < lastY.current - 8) setHidden(false);
        if (Math.abs(y - lastY.current) > 8) lastY.current = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The on-screen keyboard needs the room: hide while a text field has focus.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input:not([type=checkbox],[type=radio]), textarea, select");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const away = hidden || typing || isOpen;
  const onFormPage = FORM_PAGES.some((p) => pathname.startsWith(p));

  return (
    <nav
      aria-label="Quick actions"
      inert={away}
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:hidden",
        "flex items-center gap-2 rounded-full border border-line/80 bg-white/90 p-1.5 shadow-[0_12px_40px_-12px_rgb(4_34_43/0.45)] backdrop-blur-xl",
        "transition-[translate,opacity] duration-300 ease-out",
        away ? "pointer-events-none translate-y-[calc(100%+1.5rem)] opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      <button
        type="button"
        onClick={() => open()}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-accent-400 px-4 text-sm font-semibold text-night-950 active:scale-[0.97]"
      >
        <Sparkles className="size-4" aria-hidden />
        Ask AI
      </button>
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Delta Infosoft on WhatsApp"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white active:scale-[0.97]"
      >
        <WhatsAppIcon className="size-6" />
      </a>
      {onFormPage ? (
        <a
          href={site.phoneHref}
          className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-brand-600 to-ocean-600 px-3 text-sm font-semibold text-white active:scale-[0.98]"
        >
          <Phone className="size-4 shrink-0" aria-hidden />
          Call us
        </a>
      ) : (
        <Link
          href="/demo"
          className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-linear-to-r from-brand-600 to-ocean-600 px-3 text-sm font-semibold whitespace-nowrap text-white active:scale-[0.98]"
        >
          Book a live demo
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      )}
    </nav>
  );
}
