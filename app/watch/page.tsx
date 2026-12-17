import { Download } from "lucide-react";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { WatchFilms } from "@/components/film/watch-films";
import { Container } from "@/components/ui/primitives";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Watch: product film and tour guide",
  description:
    "Watch GroNiq in motion: a 50-second product film and a 45-second tour guide of the sample demo. Dummy data for an invented company.",
  path: "/watch",
});

export default function WatchPage() {
  return (
    <>
      <PageHero
        eyebrow="Watch"
        title={
          <>
            GroNiq + AI, <span className="text-gradient">in motion.</span>
          </>
        }
        lead="Two short films. The product film shows what GroNiq does; the tour guide shows how to use the sample demo. Every figure is dummy data for an invented company."
      />
      <section className="pb-12 md:pb-20">
        <Container>
          <WatchFilms />
          <p className="mt-6 flex items-center gap-2 text-sm text-ink-600">
            <Download className="size-4 text-brand-600" aria-hidden />
            MP4 copies for WhatsApp, YouTube or a sales deck:{" "}
            <a
              className="font-semibold text-brand-700 underline-offset-4 hover:underline"
              href="/videos/groniq-product-film.mp4"
              download
            >
              product film
            </a>
            ·
            <a
              className="font-semibold text-brand-700 underline-offset-4 hover:underline"
              href="/videos/groniq-tour-guide.mp4"
              download
            >
              tour guide
            </a>
          </p>
        </Container>
      </section>
      <CtaBand source="watch" />
    </>
  );
}
