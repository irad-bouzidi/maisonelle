# 16 — Deployment (Vercel & Netlify, existing domain)

**Prerequisites:** all feature tasks
**Spec refs:** §1 Domain Strategy, §8 Deployment Requirements

## Goal

Deploy **one** Next.js app to the **existing** domain. Both `/beauty` and `/moments` are served from it. No new domains, no subdomains, no separate deployments.

> ⚠️ Do **not** purchase or register any domain. Only attach the domain the business already owns.

## Checklist

### Common
- [ ] Use only the standard Next.js output (no `output: "export"`; the app needs server features and route handlers).
- [ ] `next.config.ts`: set `trailingSlash` to match the SEO decision (task 15); configure `images` (`remotePatterns` if a CMS or CDN is used); add security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, a basic CSP).
- [ ] Production env vars (set in the hosting dashboard, **not** committed):
  - `NEXT_PUBLIC_SITE_URL=https://<existing domain>`
  - `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CURRENCY`, `NEXT_PUBLIC_LOCALE`
- [ ] Preview deploys: `NEXT_PUBLIC_SITE_URL` can point at the preview URL; robots must output `Disallow: /` (task 15).
- [ ] Redirect `www` ↔ apex (pick one as canonical) and HTTP → HTTPS at the host level.
- [ ] Write `DEPLOYMENT.md`: env vars, DNS records for the existing domain, and the steps for each platform.

### Vercel
- [ ] Import the repo; framework preset Next.js; no `vercel.json` needed unless there are headers or redirects.
- [ ] Project → Domains: **add the existing domain**, then update DNS at the current registrar (A / CNAME as Vercel instructs). Do not buy a domain through Vercel.
- [ ] Set the env vars separately for Production and Preview.

### Netlify
- [ ] `netlify.toml`:
  ```toml
  [build]
    command = "npm run build"
    publish = ".next"

  # Netlify's Next.js runtime (auto-installed; pin it if needed)
  [[plugins]]
    package = "@netlify/plugin-nextjs"
  ```
- [ ] Domain management: **add the existing custom domain**, then update DNS at the registrar or delegate to Netlify DNS. Do not buy a domain.
- [ ] Set the env vars in Site settings → Environment variables (per deploy context).

### Nested routes / refresh
- [ ] On each platform, check that a **direct load and a hard refresh** return 200 with the correct page for:
  `/beauty/category/<slug>`, `/beauty/brands/<slug>`, `/beauty/products/<slug>`, `/moments/category/<slug>`, `/moments/products/<slug>`, `/checkout`.
- [ ] Unknown nested paths return the branded 404 with HTTP 404 status (not a 200 SPA fallback).

### CI (optional but recommended)
- [ ] GitHub Actions: `lint`, `typecheck`, `test` and `build` on each PR, with a dummy `NEXT_PUBLIC_SITE_URL`.

## Acceptance criteria

- One project / site per platform. No second deployment or domain for Beauty or Moments.
- `https://<existing domain>/`, `/beauty` and `/moments` all serve from the same deployment.
- Refreshing any nested route works on both Vercel and Netlify.
- Canonicals, sitemap and OG URLs show the existing domain.
