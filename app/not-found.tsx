import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="ledger-paper absolute inset-0 opacity-70 [--margin:8%]" />
      <Container className="relative flex flex-col items-center py-24 text-center sm:py-32">
        <svg viewBox="0 0 240 150" className="w-64" role="img" aria-label="A balance scale that does not balance">
          <path d="M120 30v100M92 135h56" stroke="#0e7f7e" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(-14 120 30)">
            <path d="M28 30h184" stroke="#0e7f7e" strokeWidth="5" strokeLinecap="round" />
            <path d="M6 78h44a22 11 0 0 1-44 0Z" fill="#1aabab" />
            <path d="M190 78h44a22 11 0 0 1-44 0Z" fill="#f87185" />
            <path
              d="M28 30 10 78M28 30l18 48M212 30l-18 48M212 30l18 48"
              stroke="#0e7f7e"
              strokeWidth="1.5"
              opacity=".5"
            />
          </g>
          <circle cx="120" cy="27" r="6" fill="#67ad4c" />
        </svg>
        <p className="mt-6 font-mono text-sm text-rose-600">Dr ≠ Cr · Error 404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
          This page doesn&apos;t tally.
        </h1>
        <p className="mt-4 max-w-md text-lg text-ink-600">
          We looked in every ledger and couldn&apos;t find it. It may have moved, or the link may be wrong.
        </p>
        <Link href="/" className={buttonClass("primary", "lg", "mt-8")}>
          Bring it back to balance
        </Link>
      </Container>
    </section>
  );
}
