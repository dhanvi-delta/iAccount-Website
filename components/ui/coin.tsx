import { cn } from "@/lib/cn";

const sizes = {
  sm: "size-7 text-xs",
  md: "size-10 text-base",
  lg: "size-14 text-xl",
  xl: "size-20 text-3xl",
};

/** An embossed teal coin, like the ₹ and $ coins in the iAccount logo. */
export function Coin({
  children,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("coin shrink-0 font-bold", sizes[size], className)}>
      <span className="drop-shadow-[0_1px_1px_rgb(3_31_30/0.35)]">{children}</span>
    </span>
  );
}
