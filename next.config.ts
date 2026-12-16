import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Tailwind CSS is small (~13 KB gzipped): inlining removes the render-blocking request.
    inlineCss: true,
  },
  // The product was renamed from iAccount to GroNiq: keep old links working.
  async redirects() {
    return [{ source: "/switch-to-iaccount", destination: "/switch-to-groniq", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
