import { cn } from "@/lib/cn";

/** The Δ mark, after the Delta Infosoft triangle. */
export function Delta({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id="delta-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#136571" />
          <stop offset="0.55" stopColor="#21a6b9" />
          <stop offset="1" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <path d="M16 3 30 28H2Z" fill="url(#delta-g)" />
      <path d="M16 11.5 23.2 24.5H8.8Z" fill="#fff" />
      <path d="M16 11.5 19.6 18 16 24.5Z" fill="#a1ebf2" opacity="0.9" />
    </svg>
  );
}

export function Logo({ className, night }: { className?: string; night?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Delta className="size-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[21px] font-bold tracking-tight", night ? "text-white" : "text-ink-900")}>
          <span className={night ? "text-mint-400" : "text-brand-600"}>i</span>Account
          <span
            className={cn("ml-1 align-super text-[10px] font-semibold", night ? "text-mint-300" : "text-emerald-700")}
          >
            +AI
          </span>
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium tracking-[0.14em] uppercase",
            night ? "text-brand-200/70" : "text-ink-500",
          )}
        >
          by Delta Infosoft
        </span>
      </span>
    </span>
  );
}
