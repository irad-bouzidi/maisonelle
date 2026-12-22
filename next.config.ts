import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { getDeployContext, resolveSiteUrl } from "./src/config/env";

export default function config(phase: string): NextConfig {
  // Resolve the canonical site URL once. Production builds fail loudly when it
  // is missing or still the placeholder; dev falls back to localhost.
  const isBuild = phase === PHASE_PRODUCTION_BUILD;
  let siteUrl: string;
  try {
    siteUrl = resolveSiteUrl(process.env);
  } catch (error) {
    if (isBuild) throw error;
    siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";
  }

  return {
    // Classic static generation: catalog routes are prerendered with
    // generateStaticParams + dynamicParams = false so unknown slugs get a real 404.
    cacheComponents: false,
    // Canonical URLs never end with a slash (see absoluteUrl in src/lib/urls.ts).
    trailingSlash: false,
    env: {
      NEXT_PUBLIC_SITE_URL: siteUrl,
      NEXT_PUBLIC_DEPLOY_CONTEXT: getDeployContext(process.env),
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
}
