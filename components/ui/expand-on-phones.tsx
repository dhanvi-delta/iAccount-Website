"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Long demos and lists keep the home page about 19 screens tall on a phone. Below 768px this shows
 * one button instead, and the content opens in place when it is tapped. From tablets up it renders
 * the content as usual and the button never shows.
 *
 * The content stays in the page (hidden with CSS), so search engines still read it. Demos inside it
 * load only once it is opened, because LazyDemo waits until its placeholder is near the screen.
 * `openOnHash` opens it when the page is reached with that #hash (for example /#plan-finder).
 */
export function ExpandOnPhones({
  label,
  openOnHash,
  className,
  night,
  children,
}: {
  label: string;
  /** For dark sections: a glass button instead of a white one. */
  night?: boolean;
  openOnHash?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!openOnHash) return;
    const check = () => {
      if (window.location.hash === `#${openOnHash}`) setOpen(true);
    };
    const t = setTimeout(check, 0);
    window.addEventListener("hashchange", check);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", check);
    };
  }, [openOnHash]);

  return (
    <>
      {!open && (
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={false}
            className={cn(
              "flex h-13 w-full items-center justify-center gap-2 rounded-full border px-6 text-base font-semibold shadow-sm active:scale-[0.98]",
              night ? "border-white/20 bg-white/8 text-white" : "border-brand-200 bg-white text-brand-700",
            )}
          >
            {label}
            <ChevronDown className="size-5" aria-hidden />
          </button>
        </div>
      )}
      <div className={cn(!open && "max-md:hidden", className)}>{children}</div>
    </>
  );
}
