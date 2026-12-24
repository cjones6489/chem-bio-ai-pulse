import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep request-time DB reads compatible with `export const dynamic = "force-dynamic"`.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/pulses/:slug.json",
        destination: "/api/v1/pulses/:slug",
      },
      {
        source: "/feeds/:slug.xml",
        destination: "/feeds/:slug",
      },
      {
        source: "/favicon.ico",
        destination: "/icon.svg",
      },
    ];
  },
};

export default nextConfig;
