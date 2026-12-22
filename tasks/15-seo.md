# 15 — SEO

**Prerequisites:** 02, 08, 09, 10, 14
**Spec refs:** §6 SEO and URL Requirements

## Goal

Make the existing domain the canonical domain, and give each page and each storefront its own distinct metadata.

## Checklist

### Metadata helper: `src/lib/seo.ts`
- [ ] `buildMetadata({ title, description, path, images?, noindex?, type? }): Metadata` returns:
  - `title`, `description`
  - `alternates.canonical: absoluteUrl(path)`
  - `openGraph: { title, description, url, siteName, images, locale, type }`
  - `twitter: { card: "summary_large_image", … }`
  - `robots` (noindex for cart, checkout and wishlist)
- [ ] Use it in **every** `page.tsx` / `generateMetadata`. No page without a canonical URL.

### Titles & descriptions
- [ ] Homepage: **"Maisonelle | Beauty, Gifts & Special Moments"**
- [ ] Beauty: **"Maisonelle Beauty | Cosmetics & Skincare"**
- [ ] Moments: **"Maisonelle Moments | Personalized Gifts & Handmade Creations"**
- [ ] Category: `{Category} | Maisonelle Beauty` / `{Occasion} Gifts | Maisonelle Moments`, with the category's own description.
- [ ] Brand: `{Brand} | Maisonelle Beauty`.
- [ ] Product: `product.seo.title ?? "{Name} | Maisonelle Beauty|Moments"`.
- [ ] Root layout `title.template` as a fallback only. Check that no two indexable pages share a title or description.

### Open Graph images
- [ ] Default OG image for each section: `src/app/opengraph-image.(png|tsx)`, `src/app/beauty/opengraph-image`, `src/app/moments/opengraph-image` (themed).
- [ ] Product pages use the first product image as the OG image.

### Sitemap: `src/app/sitemap.ts`
- [ ] Include `/`, `/beauty`, `/moments`, all categories (both), all brands, all products (both), and the content pages.
- [ ] Exclude `/cart`, `/checkout` and `/wishlist`.
- [ ] Every URL is built with `absoluteUrl()`. Include `lastModified`.

### Robots: `src/app/robots.ts`
- [ ] Allow all; disallow `/cart`, `/checkout` and `/wishlist`; `sitemap: absoluteUrl("/sitemap.xml")`; `host: siteConfig.url`.
- [ ] On **non-production** deploys (preview URLs), output `Disallow: /` so previews are never indexed.

### Structured data (JSON-LD)
- [ ] `JsonLd` component (`<script type="application/ld+json">`).
- [ ] Homepage: `Organization` (name, logo, url, sameAs socials) + `WebSite`.
- [ ] Product pages: `Product` with `name`, `image[]`, `description`, `sku` (id), `brand` (Beauty), `offers { price, priceCurrency, availability, url }`.
- [ ] Category and brand pages: `CollectionPage` + `ItemList`.
- [ ] All pages with breadcrumbs: `BreadcrumbList`.
- [ ] FAQ: `FAQPage`.

## Acceptance criteria

- The canonical URL on every page = `NEXT_PUBLIC_SITE_URL` + path, with no trailing-slash inconsistency (pick a `trailingSlash` setting and keep it).
- `/sitemap.xml` and `/robots.txt` return valid output with absolute URLs on the configured domain.
- The Google Rich Results Test passes for a Beauty and a Moments product page.
- The Beauty and Moments homepages have distinct titles, descriptions and OG images.
