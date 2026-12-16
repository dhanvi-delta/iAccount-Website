import { Coin } from "@/components/ui/coin";
import { Mark } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

/**
 * The GroNiq mark flies out behind the GroNiq AI chat, with "insight coins"
 * carrying small findings around it.
 */
export function HeroArt({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <Mark
        eager
        sizes="(min-width: 1024px) 420px, 0px"
        className="absolute -top-28 -right-24 hidden h-[34rem] w-auto rotate-[8deg] opacity-90 lg:block"
      />
      <div className="relative">{children}</div>
      <InsightCoin
        className="-top-16 left-2"
        symbol="₹"
        title="₹12.49 L past due"
        sub="found by GroNiq AI"
        delay="0s"
      />
      <InsightCoin className="-bottom-16 left-6" symbol="✓" title="Debit = Credit" sub="books tally" delay="1.2s" />
      <InsightCoin
        className="-right-4 -bottom-16 lg:-right-8"
        symbol="✦"
        title="Asked in Gujarati"
        sub="answered with proof"
        delay="2.1s"
      />
    </div>
  );
}

function InsightCoin({
  className,
  symbol,
  title,
  sub,
  delay,
}: {
  className?: string;
  symbol: string;
  title: string;
  sub: string;
  delay: string;
}) {
  return (
    <div
      aria-hidden
      style={{ animationDelay: delay }}
      className={cn(
        "absolute z-10 hidden animate-float items-center gap-2.5 rounded-full border border-white/80 bg-white/90 py-1.5 pr-4 pl-1.5 shadow-[0_16px_40px_-16px_rgb(11_125_137/0.55)] backdrop-blur sm:flex",
        className,
      )}
    >
      <Coin size="md">{symbol}</Coin>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-ink-900">{title}</span>
        <span className="block text-[11px] text-ink-600">{sub}</span>
      </span>
    </div>
  );
}
