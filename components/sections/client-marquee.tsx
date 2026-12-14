import { site } from "@/content/site";

export function ClientMarquee() {
  const names = [...site.clients, ...site.clients];
  return (
    <section aria-label="Businesses running on Delta Infosoft software" className="border-y border-line bg-white py-8">
      <p className="text-center text-xs font-semibold tracking-[0.18em] text-ink-500 uppercase">
        Businesses running on Delta Infosoft software
      </p>
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
          {names.map((n, i) => (
            <li
              key={i}
              aria-hidden={i >= site.clients.length}
              className="text-xl font-bold tracking-tight whitespace-nowrap text-ink-500 transition-colors hover:text-brand-700"
            >
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
