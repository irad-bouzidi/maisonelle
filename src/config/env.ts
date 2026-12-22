import { z } from "../lib/zod";

/**
 * Centralized environment configuration.
 *
 * `NEXT_PUBLIC_SITE_URL` is the single source of truth for the site's origin
 * (the business's existing domain in production). It is resolved once at build
 * time by `resolveSiteUrl()` (called from `next.config.ts`) and inlined into the
 * client and server bundles, so every absolute URL in the app derives from it.
 */

const DEV_FALLBACK_URL = "http://localhost:3000";

/** Matches the placeholder from `.env.example` without spelling it literally. */
const PLACEHOLDER_PATTERN = /your[_-]?existing[_-]?domain/i;

const urlSchema = z
  .url({ message: "NEXT_PUBLIC_SITE_URL must be a valid absolute URL" })
  .transform((value) => value.replace(/\/+$/, ""));

type EnvSource = Record<string, string | undefined>;

export type DeployContext = "production" | "preview" | "development";

/** Works out whether this build is production, a host preview, or local dev. */
export function getDeployContext(source: EnvSource = process.env): DeployContext {
  // Vercel: production | preview | development
  if (source.VERCEL_ENV) {
    return source.VERCEL_ENV === "production"
      ? "production"
      : source.VERCEL_ENV === "preview"
        ? "preview"
        : "development";
  }
  // Netlify: production | deploy-preview | branch-deploy | dev
  if (source.CONTEXT) {
    if (source.CONTEXT === "production") return "production";
    if (source.CONTEXT === "dev") return "development";
    return "preview";
  }
  return source.NODE_ENV === "production" ? "production" : "development";
}

function withProtocol(host: string): string {
  return host.startsWith("http") ? host : `https://${host}`;
}

/**
 * Resolves the canonical site URL.
 *
 * - Uses `NEXT_PUBLIC_SITE_URL` when set (trailing slash stripped).
 * - Preview deploys may fall back to the host's preview URL.
 * - Development falls back to `http://localhost:3000`.
 * - Production throws when the variable is missing, invalid or still the placeholder.
 */
export function resolveSiteUrl(source: EnvSource = process.env): string {
  const context = getDeployContext(source);
  const raw = source.NEXT_PUBLIC_SITE_URL?.trim();

  if (raw && PLACEHOLDER_PATTERN.test(raw)) {
    if (context === "development") return DEV_FALLBACK_URL;
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is still the placeholder from .env.example. " +
        "Set it to the business's existing domain (e.g. https://example.com).",
    );
  }

  if (raw) {
    const parsed = urlSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error(`Invalid NEXT_PUBLIC_SITE_URL "${raw}": ${parsed.error.issues[0]?.message}`);
    }
    return parsed.data;
  }

  if (context === "preview") {
    const previewHost = source.DEPLOY_PRIME_URL || source.URL || source.VERCEL_URL;
    if (previewHost) return urlSchema.parse(withProtocol(previewHost));
  }

  if (context === "development") return DEV_FALLBACK_URL;

  throw new Error(
    "NEXT_PUBLIC_SITE_URL is required for production builds. " +
      "Set it to the business's existing domain in the hosting dashboard (see .env.example).",
  );
}

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: urlSchema,
  NEXT_PUBLIC_WHATSAPP_NUMBER: z
    .string()
    .regex(/^\d*$/, "NEXT_PUBLIC_WHATSAPP_NUMBER must contain digits only (international format)")
    .default(""),
  NEXT_PUBLIC_CURRENCY: z.string().length(3).default("TND"),
  NEXT_PUBLIC_LOCALE: z.string().min(2).default("fr-TN"),
  NEXT_PUBLIC_DEPLOY_CONTEXT: z
    .enum(["production", "preview", "development"])
    .default("development"),
});

/**
 * Public env, validated. Each variable is read literally so Next.js can inline it
 * into client bundles.
 */
export const env = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || DEV_FALLBACK_URL,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || undefined,
  NEXT_PUBLIC_CURRENCY: process.env.NEXT_PUBLIC_CURRENCY || undefined,
  NEXT_PUBLIC_LOCALE: process.env.NEXT_PUBLIC_LOCALE || undefined,
  NEXT_PUBLIC_DEPLOY_CONTEXT: process.env.NEXT_PUBLIC_DEPLOY_CONTEXT || undefined,
});
