import { Container } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms", description: "Terms of use for this website.", path: "/terms" });

// TODO (owner): replace with Delta Infosoft's reviewed terms.
export default function TermsPage() {
  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight text-ink-900">Terms of use</h1>
      <div className="mt-8 space-y-5 text-ink-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-900">
        <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
          Draft for review. Delta Infosoft&apos;s legal team should confirm this text before launch.
        </p>
        <h2>This website</h2>
        <p>
          This website describes iAccount, software by {site.company}. Content is for information and may change without
          notice.
        </p>
        <h2>Sample data</h2>
        <p>
          All figures, companies and people shown in product screens and the DeltaIQ demo on this website are fictional
          sample data.
        </p>
        <h2>Contact</h2>
        <p>
          Questions? Write to{" "}
          <a className="font-semibold text-brand-700" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
