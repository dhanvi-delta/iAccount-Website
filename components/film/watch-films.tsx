"use client";

import { ProductFilm, productScenes } from "./product-film";
import { TourFilm, tourScenes } from "./tour-film";

const fmt = (ms: number) => `${Math.round(ms / 1000)}s`;

/** Both films with their chapter lists, for /watch. */
export function WatchFilms() {
  return (
    <div className="grid grid-cols-1 gap-10">
      {[
        {
          key: "product",
          title: "Product film",
          sub: "What GroNiq + AI does, in 50 seconds",
          Film: ProductFilm,
          scenes: productScenes,
        },
        {
          key: "tour",
          title: "Tour guide",
          sub: "How to use the sample demo, in 45 seconds",
          Film: TourFilm,
          scenes: tourScenes,
        },
      ].map(({ key, title, sub, Film, scenes }) => (
        <article key={key} className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <Film autoPlay={key === "product"} />
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-900">{title}</h2>
            <p className="mt-1 text-ink-600">{sub}</p>
            <ol className="mt-4 space-y-2 text-sm">
              {scenes
                .filter((s) => s.caption)
                .map((s, i) => (
                  <li key={s.id} className="flex gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-semibold text-ink-900">{s.chapter}</span>{" "}
                      <span className="text-ink-500">· {fmt(s.duration)}</span>
                      <span className="block text-ink-600">{s.caption}</span>
                    </span>
                  </li>
                ))}
            </ol>
          </div>
        </article>
      ))}
    </div>
  );
}
