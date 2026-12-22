# Deploying Maisonelle

Maisonelle is **one Next.js application on one domain**: the business's **existing** domain.

- `https://<existing-domain>/` → Maisonelle
- `https://<existing-domain>/beauty` → Maisonelle Beauty
- `https://<existing-domain>/moments` → Maisonelle Moments

> ⚠️ **Do not purchase or register any domain**, and do not create subdomains or separate
> deployments for Beauty or Moments. Only attach the domain the business already owns.

The app works on **Vercel** and **Netlify**. Pick one host for production; create **one**
project/site there.

---

## 1. Environment variables

All environment-specific values live in env vars (validated in `src/config/env.ts`). Set them in
the hosting dashboard. **Never commit them.** `.env.example` lists them.

| Variable                      | Production                  | Preview  | Notes                                                                                                                                                                                                 |
| ----------------------------- | --------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | `https://<existing-domain>` | optional | No trailing slash. **Required for production builds**: the build fails if it is missing or still the placeholder. Drives every canonical, OG URL, sitemap entry and the links inside WhatsApp orders. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | e.g. `216XXXXXXXX`          | same     | International format, digits only. Receives orders.                                                                                                                                                   |
| `NEXT_PUBLIC_CURRENCY`        | `TND`                       | same     | ISO 4217 code.                                                                                                                                                                                        |
| `NEXT_PUBLIC_LOCALE`          | `fr-TN`                     | same     | Used for price formatting.                                                                                                                                                                            |

**Preview deploys:** if `NEXT_PUBLIC_SITE_URL` is not set, previews fall back to the host's preview
URL (`VERCEL_URL`, or Netlify's `DEPLOY_PRIME_URL`). Previews always serve `robots.txt` with
`Disallow: /`, so they are never indexed. Only the production context is indexable.

`NEXT_PUBLIC_*` values are inlined at build time: **redeploy after changing them**.

---

## 2. Canonical host: apex vs `www`

Pick **one** canonical host (recommended: the apex, `https://<existing-domain>`) and use exactly
that value in `NEXT_PUBLIC_SITE_URL`. Configure the other host to **redirect** to it at the host
level (both platforms do this when you add both domains and mark one as primary). HTTPS
certificates and HTTP → HTTPS redirects are automatic on both platforms.

---

## 3. Vercel

1. **Import** the Git repository in Vercel. Framework preset: **Next.js** (auto-detected). Build
   command `npm run build`, output default. No `vercel.json` is needed: headers live in
   `next.config.ts`.
2. **Settings → Environment Variables**: add the variables above, **separately for Production and
   Preview**.
3. **Settings → Domains → Add**: enter the **existing** domain (and `www.` if used). Choose which
   one redirects to the other. **Do not buy a domain through Vercel.**
4. **DNS at the current registrar.** Vercel shows the exact records to create. Typically:
   - apex: `A` record → the IP shown by Vercel
   - `www`: `CNAME` → the Vercel DNS target shown in the dashboard

   Alternatively, delegate the domain's nameservers to Vercel.

5. Redeploy production once the domain is verified.

## 4. Netlify

1. **Add new site → Import an existing project** from Git. `netlify.toml` sets the build
   (`npm run build`, publish `.next`, Node 24) and pins `@netlify/plugin-nextjs`, the Next.js runtime.
2. **Site configuration → Environment variables**: add the variables above, scoped per deploy
   context (Production / Deploy previews / Branch deploys).
3. **Domain management → Add a domain you already own**: enter the **existing** domain. **Do not
   buy a domain through Netlify.**
4. **DNS at the current registrar.** Netlify shows the exact records. Typically:
   - apex: `A` record → Netlify's load balancer IP (or `ALIAS`/`ANAME` → `<site>.netlify.app`)
   - `www`: `CNAME` → `<site>.netlify.app`

   Alternatively, delegate the domain to Netlify DNS.

5. Set the primary domain (the other one redirects) and wait for the HTTPS certificate.

---

## 5. Post-deploy checks

Run these against the production domain (and once on a preview):

- A **direct load and a hard refresh** return 200 with the right page for:
  `/beauty/category/skincare`, `/beauty/brands/nour-botanica`,
  `/beauty/products/hydrating-rose-serum`, `/moments/category/engagement`,
  `/moments/products/engagement-keepsake-box`, `/checkout`.
- Unknown nested paths (e.g. `/beauty/products/does-not-exist`,
  `/moments/products/hydrating-rose-serum`) return the branded 404 **with HTTP 404**. Catalog
  routes are prerendered with `dynamicParams = false`, so there is no SPA fallback.
- `/robots.txt` and `/sitemap.xml` show absolute URLs on the existing domain; page canonicals and
  `og:url` use it too.
- A test WhatsApp order opens the business number with product links on the existing domain.

The full acceptance list is in [`tasks/17-final-qa-checklist.md`](tasks/17-final-qa-checklist.md).

---

## 6. CI

`.github/workflows/ci.yml` runs on every PR and on `main`: `lint`, `typecheck`, `format:check`,
`test`, `check:domain` (no hardcoded site domain in `src/`) and `build`, using a dummy
`NEXT_PUBLIC_SITE_URL`.

## Local production check

```bash
NEXT_PUBLIC_SITE_URL=https://example.com npm run build && npm run start
```
