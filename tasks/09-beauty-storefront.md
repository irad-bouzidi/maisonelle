# 09 — Maisonelle Beauty Storefront (`/beauty`)

**Prerequisites:** 07
**Spec refs:** §2 Storefront 1, §3 (secondary nav), §4 (Beauty personality), §6

## Goal

A dedicated cosmetics and skincare storefront: elegant, clean, premium and product-focused. It is built from the shared components.

## Checklist

### Layout: `src/app/beauty/layout.tsx`
- [ ] Wrap the children in `<div data-theme="beauty">`.
- [ ] **Secondary navigation**: a `CategoryNav` with the Beauty categories (from `getCategories("BEAUTY")`) plus a "Brands" entry or dropdown listing the brands.
- [ ] Storefront sub-header: "Maisonelle Beauty" wordmark / label.

### `/beauty`: `src/app/beauty/page.tsx`
- [ ] Beauty hero (clean product shot, minimal copy).
- [ ] Category tiles.
- [ ] Featured Beauty products.
- [ ] Brands strip (logos → `/beauty/brands/[slug]`).
- [ ] Full catalog: `ProductListingPage` with all BEAUTY products, sort (`?sort=`).
- [ ] Metadata: title **"Maisonelle Beauty | Cosmetics & Skincare"**, a distinct Beauty description, canonical `/beauty`.

### `/beauty/category/[slug]`
- [ ] `generateStaticParams` from the BEAUTY categories.
- [ ] `notFound()` for unknown slugs.
- [ ] `ProductListingPage` with the category name and description, and the active state in the secondary nav.
- [ ] `generateMetadata`: e.g. "Skincare | Maisonelle Beauty", the category description, canonical.

### `/beauty/brands/[slug]`
- [ ] `generateStaticParams` from the brands. `notFound()` for unknown slugs.
- [ ] Brand header (logo, description) + `ProductListingPage` with `getProductsByBrand`.
- [ ] `generateMetadata`: e.g. "{Brand} | Maisonelle Beauty".

### `/beauty/products/[slug]`
- [ ] `generateStaticParams` from the BEAUTY products.
- [ ] Render the shared `ProductDetailPage` with `businessType="BEAUTY"`. `notFound()` for unknown slugs **or** if the slug belongs to a MOMENTS product.
- [ ] Beauty-specific sections show when the data exists: ingredients, how to use, volume, and brand link.
- [ ] `generateMetadata` plus Product JSON-LD (task 15).

### Config
- [ ] Set `dynamicParams` deliberately: `false` with static seed data, so unknown slugs return 404.

## Acceptance criteria

- Every Beauty route renders with the Beauty theme, the shared header and footer, and the Beauty secondary nav.
- `/beauty/products/<moments-slug>` returns 404.
- Direct load and refresh work on every nested Beauty route.
- No product UI is reimplemented here, only shared components.
