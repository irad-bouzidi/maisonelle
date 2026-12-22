import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { getDeployContext, resolveSiteUrl } from "./src/config/env";

/** Basic CSP. Next.js inlines bootstrap scripts, so 'unsafe-inline' is required without nonces. */
function contentSecurityPolicy(isDev: boolean) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self'${isDev ? " ws:" : ""}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export default function config(phase: string): NextConfig {
  // Resolve the canonical site URL once. Production builds fail loudly when it
  // is missing or still the placeholder; dev falls back to localhost.
  const isBuild = phase === PHASE_PRODUCTION_BUILD;
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  let siteUrl: string;
  try {
    siteUrl = resolveSiteUrl(process.env);
  } catch (error) {
    if (isBuild) throw error;
    siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";
  }

  return {
    // Standard Next.js output (no static export): the app uses route handlers
    // and generated metadata images. One deployment serves /, /beauty and /moments.
    // Classic static generation: catalog routes are prerendered with
    // generateStaticParams + dynamicParams = false so unknown slugs get a real 404.
    cacheComponents: false,
    // Canonical URLs never end with a slash (see absoluteUrl in src/lib/urls.ts).
    trailingSlash: false,
    poweredByHeader: false,
    env: {
      NEXT_PUBLIC_SITE_URL: siteUrl,
      NEXT_PUBLIC_DEPLOY_CONTEXT: getDeployContext(process.env),
    },
    images: {
      formats: ["image/avif", "image/webp"],
      // Add remotePatterns here if product images move to a CMS or CDN.
      remotePatterns: [],
    },
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "Content-Security-Policy", value: contentSecurityPolicy(isDev) },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "DENY" },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
            },
          ],
        },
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
}
