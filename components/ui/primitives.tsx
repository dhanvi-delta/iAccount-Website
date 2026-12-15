import { cn } from "@/lib/cn";
import { NoteTip } from "./logo";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  // One page frame for the whole site: nearly edge to edge, slim gutters, capped for ultra-wide screens.
  return <div className={cn("mx-auto w-full max-w-480 px-4 sm:px-6 lg:px-8 xl:px-10", className)}>{children}</div>;
}

export function Eyebrow({
  children,
  night,
  className,
}: {
  children: React.ReactNode;
  night?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase",
        night ? "border-mint-400/30 bg-mint-400/10 text-mint-300" : "border-brand-200 bg-brand-50 text-brand-700",
        className,
      )}
    >
      <NoteTip className="h-3 w-4.5" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  night,
  align = "center",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  night?: boolean;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && <Eyebrow night={night}>{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          "mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08]",
          night ? "text-white" : "text-ink-900",
        )}
      >
        {title}
      </Tag>
      {lead && <p className={cn("mt-5 text-lg text-pretty", night ? "text-brand-100/80" : "text-ink-600")}>{lead}</p>}
    </div>
  );
}

/** "Δ +18%" change chip. */
export function DeltaChip({ value, down, className }: { value: string; down?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "tabular inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
        down ? "bg-rose-50 text-rose-600" : "bg-leaf-50 text-leaf-700",
        className,
      )}
    >
      <span aria-hidden className={cn("inline-block text-[9px]", down && "rotate-180")}>
        ▲
      </span>
      <span className="sr-only">{down ? "down" : "up"}</span>
      {value}
    </span>
  );
}

export function Keycap({
  children,
  active,
  className,
  size = "md",
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center rounded-md border border-b-[3px] font-mono font-semibold transition-all",
        size === "sm" ? "min-w-6 px-1.5 py-0.5 text-[10px]" : "min-w-9 px-2 py-1 text-xs",
        active
          ? "translate-y-px border-brand-600 border-b-brand-800 bg-brand-600 text-white"
          : "border-line border-b-ink-400/60 bg-white text-ink-700",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export function SampleBadge({ night, className }: { night?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
        night ? "bg-white/10 text-brand-100" : "bg-amber-50 text-amber-700",
        className,
      )}
    >
      Dummy data
    </span>
  );
}
