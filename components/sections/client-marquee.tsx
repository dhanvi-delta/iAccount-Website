import { site } from "@/content/site";

/** Kinds of business GroNiq is built for. No client names: the site uses dummy data only. */
export function ClientMarquee() {
  const names = [...site.builtFor, ...site.builtFor];
  return (
    <section aria-label="Built for Indian businesses like these" className="border-y border-line bg-white py-8">
      <p className="text-center text-xs font-semibold tracking-[0.18em] text-ink-500 uppercase">
        Built for Indian businesses like these
      </p>
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
          {names.map((n, i) => (
            <li
              key={i}
              aria-hidden={i >= site.builtFor.length}
              className="flex items-center gap-10 text-xl font-semibold tracking-tight whitespace-nowrap text-ink-500"
            >
              {n}
              <span className="size-1.5 rounded-full bg-accent-400" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
