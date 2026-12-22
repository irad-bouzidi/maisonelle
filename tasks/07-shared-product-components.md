# 07 — Shared Product Components

**Prerequisites:** 03, 04, 06
**Spec refs:** §7 ("Use shared components… Avoid duplicated implementations"), §5

## Goal

Build every product UI piece **once** and use it in both storefronts. Visual differences come from theme tokens and a few optional props, not forked components.

## Checklist

All components go under `src/components/product/`.

- [ ] `ProductCard`: image (via `next/image`), name, price / compare-at price, brand (Beauty) or "Personalizable" badge (Moments), wishlist heart, link from `productPath()`. Optional `variant` prop for small layout differences.
- [ ] `ProductGrid`: responsive grid of `ProductCard`s with an empty state.
- [ ] `ProductGallery`: main image and thumbnails, zoom on desktop, swipe on mobile.
- [ ] `ProductInfo`: title, price, short description, stock status, lead time (Moments), brand link (Beauty).
- [ ] `CustomizationForm` (client): renders `product.customization` fields dynamically (text, textarea, select, date, color), with validation (required, maxLength via zod), a live price total including `priceDelta`, and a character counter.
- [ ] `AddToCartButton` (client): quantity selector. Disabled until the required customization is valid. Calls `cartStore.addItem`.
- [ ] `WishlistButton` (client): heart toggle with an accessible label ("Add to wishlist" / "Remove from wishlist").
- [ ] `ProductDetails`: tabs or accordion for the description, ingredients / how to use (Beauty), and personalization info / lead time (Moments). Render only the sections that have data.
- [ ] `RelatedProducts`: from `getRelatedProducts()`, same storefront.
- [ ] `CategoryNav`: horizontal scrollable list of category links, used by both storefront secondary navs (input: `businessType` and the categories).
- [ ] `SortAndFilter` (client): sort by featured / price asc / price desc / newest, kept in URL search params (`?sort=`). Category pages are server rendered and read `searchParams`.
- [ ] `Breadcrumbs`: also emits `BreadcrumbList` JSON-LD (see task 15).
- [ ] **Shared product detail page template:** `src/components/product/ProductDetailPage.tsx`, used by **both** `/beauty/products/[slug]` and `/moments/products/[slug]`, which differ only in the `businessType` they pass.
- [ ] **Shared listing template:** `src/components/product/ProductListingPage.tsx` (heading, description, `CategoryNav`, `SortAndFilter`, `ProductGrid`), used by the storefront home, category and brand pages.

## Acceptance criteria

- `grep` shows no duplicated card, grid, gallery or add-to-cart code under `src/app/beauty` or `src/app/moments`. Route files are thin wrappers.
- Required customization fields block add-to-cart and show inline errors.
- Images have meaningful `alt` text and explicit sizes, with no layout shift.
