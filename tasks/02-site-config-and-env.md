# 02 — Centralized Site Config & Environment

**Prerequisites:** 01
**Spec refs:** §1 Domain Strategy, §6 SEO, §8 Deployment ("Keep environment-specific configuration centralized")

## Goal

Keep every environment-specific value (domain, WhatsApp number, currency) in one place. The real domain must never be hardcoded.

## Checklist

- [ ] Create `.env.example` (committed):
  ```env
  # Production: the existing business domain, no trailing slash
  NEXT_PUBLIC_SITE_URL=https://YOUR_EXISTING_DOMAIN
  # WhatsApp number in international format, digits only (e.g. 216XXXXXXXX)
  NEXT_PUBLIC_WHATSAPP_NUMBER=
  NEXT_PUBLIC_CURRENCY=TND
  NEXT_PUBLIC_LOCALE=fr-TN
  ```
- [ ] Create `.env.local` for development with `NEXT_PUBLIC_SITE_URL=http://localhost:3000` (git-ignored).
- [ ] `src/config/env.ts`: parse and validate the env vars with `zod`.
  - `NEXT_PUBLIC_SITE_URL` must be a valid URL. Strip any trailing slash.
  - Fail the **production build** with a clear message if it is missing or still the placeholder.
  - Fall back to `http://localhost:3000` in development only.
  - Optional: fall back to `VERCEL_URL` / Netlify `URL` / `DEPLOY_PRIME_URL` for **preview** deploys only.
- [ ] `src/config/site.ts`: export a single `siteConfig` object:
  ```ts
  export const siteConfig = {
    name: "Maisonelle",
    url: env.NEXT_PUBLIC_SITE_URL,
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    currency: env.NEXT_PUBLIC_CURRENCY,
    locale: env.NEXT_PUBLIC_LOCALE,
    storefronts: {
      BEAUTY:  { name: "Maisonelle Beauty",  basePath: "/beauty" },
      MOMENTS: { name: "Maisonelle Moments", basePath: "/moments" },
    },
    contact: { email: "", phone: "", instagram: "", address: "" },
  } as const;
  ```
- [ ] `src/lib/urls.ts`: helpers that are the **only** way to build URLs:
  - `absoluteUrl(path: string): string` returns `${siteConfig.url}${path}`
  - `productPath(product)` returns `/beauty/products/[slug]` or `/moments/products/[slug]` depending on `businessType`
  - `categoryPath(businessType, slug)`, `brandPath(slug)`, `storefrontPath(businessType)`
- [ ] `src/lib/format.ts`: `formatPrice(amount)` using `Intl.NumberFormat(siteConfig.locale, { style: "currency", currency })`.
- [ ] In `src/app/layout.tsx`, set `metadataBase: new URL(siteConfig.url)`.
- [ ] Add a lint guard: an ESLint `no-restricted-syntax` rule or a CI `grep` that fails if a literal `https://` domain for the site appears outside `src/config`.

## Acceptance criteria

- Changing `NEXT_PUBLIC_SITE_URL` in env changes every canonical URL, OG URL and sitemap entry. No code change is needed.
- A production build with no `NEXT_PUBLIC_SITE_URL` fails loudly.
- `grep -r "YOUR_EXISTING_DOMAIN" src/` returns nothing.
