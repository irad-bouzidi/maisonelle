import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Classic static generation: catalog routes are prerendered with
  // generateStaticParams + dynamicParams = false so unknown slugs get a real 404.
  cacheComponents: false,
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
