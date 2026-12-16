import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";
import { createElement } from "react";
import { eyebrowIcon } from "@/lib/eyebrow-icons";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  // Page frame matching deltainfosoft.com: 1280px max (max-w-7xl) with 16 / 24 / 32px side padding.
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** The small pill above a heading. Its icon matches the words (lib/eyebrow-icons.ts) unless one is passed. */
export function Eyebrow({
  children,
  night,
  className,
  icon,
}: {
  children: React.ReactNode;
  night?: boolean;
  className?: string;
  icon?: LucideIcon;
}) {
  // The icon is a static component picked from a fixed map, not created here.
  const glyph = createElement(icon ?? eyebrowIcon(children), {
    className: cn("size-3.5 shrink-0", night ? "text-sun-400" : "text-accent-600"),
    "aria-hidden": true,
    strokeWidth: 2.25,
  });
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase",
        night ? "border-sun-400/30 bg-sun-400/10 text-sun-300" : "border-brand-200 bg-brand-50 text-brand-700",
        className,
      )}
    >
      {glyph}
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
  icon,
}: {
  eyebrow?: string;
  /** Override the eyebrow's icon. */
  icon?: LucideIcon;
  title: React.ReactNode;
  lead?: React.ReactNode;
  night?: boolean;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <Eyebrow night={night} icon={icon}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        className={cn(
          "mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.1]",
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
        down ? "bg-rose-50 text-rose-600" : "bg-brand-50 text-brand-700",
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
