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
    return [
      { source: "/switch-to-iaccount", destination: "/switch-to-groniq", permanent: true },
      // No customer stories yet (only real, permitted ones will be added): send old links to About.
      { source: "/customers", destination: "/about", permanent: false },
    ];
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
