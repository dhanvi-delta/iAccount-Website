import Image from "next/image";
import deltaInfosoft from "@/public/brand/delta-infosoft.webp";
import mark from "@/public/brand/groniq-mark.webp";
import wordmark from "@/public/brand/groniq-wordmark.webp";
import { cn } from "@/lib/cn";

/** The GroNiq mark: a shield (trust), a check (books that are right) and a rising arrow (growth). */
export function Mark({ className, eager, sizes = "64px" }: { className?: string; eager?: boolean; sizes?: string }) {
  return <Image src={mark} alt="" className={className} loading={eager ? "eager" : "lazy"} sizes={sizes} />;
}

/** Horizontal lockup: mark + "GroNiq" wordmark + a small "+AI" tab (GroNiq is Accounts + AI). */
export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image src={mark} alt="" className="h-10 w-auto shrink-0 sm:h-11" loading="eager" sizes="48px" />
      <Image
        src={wordmark}
        alt="GroNiq"
        className={cn("w-auto shrink-0", compact ? "h-7" : "h-7 sm:h-8")}
        loading="eager"
        sizes="110px"
      />
      <span className="ml-0.5 hidden self-start rounded-md bg-accent-400 sm:inline-block px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-night-950">
        +AI
      </span>
    </span>
  );
}

export function DeltaInfosoftLogo({ className }: { className?: string }) {
  return <Image src={deltaInfosoft} alt="Delta Infosoft" className={className} sizes="180px" />;
}

/** Kept for the "Δ change" chip and diagrams. */
export function Delta({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3 30 28H2Z" fill="#18a8a8" />
      <path d="M16 11.5 23.2 24.5H8.8Z" fill="#fff" />
    </svg>
  );
}
