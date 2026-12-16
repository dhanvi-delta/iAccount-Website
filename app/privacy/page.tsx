import { Container } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How this website handles your information.",
  path: "/privacy",
});

// TODO (owner): replace with Delta Infosoft's reviewed privacy policy.
export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-ink-900">Privacy</h1>
      <div className="mt-8 space-y-5 text-ink-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-900">
        <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
          Draft for review. Delta Infosoft&apos;s legal team should confirm this text before launch.
        </p>
        <h2>What we collect</h2>
        <p>
          When you request a demo or contact us, we collect the details you enter: name, phone, company and, if you give
          them, email, city, industry and your message.
        </p>
        <h2>How we use it</h2>
        <p>Only to contact you about your request and to arrange a demo or quote. We do not sell your information.</p>
        <h2>The GroNiq AI demo on this site</h2>
        <p>
          The GroNiq AI demo on this website runs in your browser on fictional sample data. Questions you type into it
          are not sent to any server.
        </p>
        <h2>Contact</h2>
        <p>
          For any privacy question, write to{" "}
          <a className="font-semibold text-brand-700" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
