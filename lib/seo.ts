import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Faq } from "@/content/faqs";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: "Delta iAccount",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.company,
  url: site.deltaUrl,
  logo: new URL("/brand/delta-infosoft.png", site.url).toString(),
  foundingDate: String(site.founded),
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "A-701, Safal Profitaire, Corporate Road, Satellite",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380015",
    addressCountry: "IN",
  },
  sameAs: site.social.map((s) => s.href),
};

export const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Delta iAccount",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Accounting software",
  operatingSystem: "Web browser",
  description: site.description,
  url: site.url,
  image: new URL("/brand/iaccount-app-icon.png", site.url).toString(),
  publisher: { "@type": "Organization", name: site.company },
};

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).toString(),
    })),
  };
}
