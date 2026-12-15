import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { site } from "@/content/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/ai", priority: 0.9 },
  { path: "/free-demo", priority: 0.9 },
  { path: "/watch", priority: 0.7 },
  { path: "/features", priority: 0.9 },
  { path: "/gst-tds", priority: 0.9 },
  { path: "/industries", priority: 0.7 },
  { path: "/integrations", priority: 0.6 },
  { path: "/switch-to-iaccount", priority: 0.7 },
  { path: "/pricing", priority: 0.7 },
  { path: "/customers", priority: 0.6 },
  { path: "/demo", priority: 0.8 },
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  ...industries.map((i) => ({ path: `/industries/${i.slug}`, priority: 0.6 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: new URL(r.path, site.url).toString(),
    lastModified: "2026-12-14",
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
