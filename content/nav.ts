import { featureGroups } from "./features";
import { industries } from "./industries";

/** The "Features" menu: the parts of GroNiq, from content/features.ts. */
export const featureMenu = featureGroups.map((f) => ({
  label: f.title,
  description: f.short,
  href: `/features#${f.id}`,
  icon: f.icon,
}));

export const industryMenu = industries.map((i) => ({
  label: i.name,
  description: i.line,
  href: `/industries/${i.slug}`,
  icon: i.icon,
}));

export const companyMenu = [
  { label: "About Delta Infosoft", href: "/about" },
  { label: "Customers", href: "/customers" },
  { label: "Integrations", href: "/integrations" },
  { label: "Switch to GroNiq", href: "/switch-to-groniq" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "GroNiq",
    links: [
      { label: "Free demo", href: "/free-demo" },
      { label: "Watch the films", href: "/watch" },
      { label: "All features", href: "/features" },
      { label: "GroNiq AI", href: "/ai" },
      { label: "GST & TDS", href: "/gst-tds" },
      { label: "Integrations", href: "/integrations" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Industries",
    links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Customers", href: "/customers" },
      { label: "Switch to GroNiq", href: "/switch-to-groniq" },
      { label: "Book a demo", href: "/demo" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
