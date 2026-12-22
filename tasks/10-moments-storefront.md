# 10 — Maisonelle Moments Storefront (`/moments`)

**Prerequisites:** 07
**Spec refs:** §2 Storefront 2, §3 (secondary nav for occasions), §4 (Moments personality), §5 (customization), §6

## Goal

A dedicated storefront for personalized gifts and handmade creations: romantic, creative, warm and handmade. It is built from the same shared components as Beauty.

## Checklist

### Layout: `src/app/moments/layout.tsx`
- [ ] Wrap the children in `<div data-theme="moments">`.
- [ ] **Secondary navigation**: a `CategoryNav` with the gift **occasions** (from `getCategories("MOMENTS")`): engagement, wedding, birthday, baby, anniversary, etc.
- [ ] Storefront sub-header: "Maisonelle Moments" label.

### `/moments`: `src/app/moments/page.tsx`
- [ ] Romantic hero (handmade / gift-wrapping visual, warm copy).
- [ ] "Shop by occasion" tiles.
- [ ] Featured Moments creations.
- [ ] "How personalization works" (choose → personalize → we handcraft → delivered), with the typical lead time.
- [ ] Full catalog: `ProductListingPage` with all MOMENTS products.
- [ ] Metadata: title **"Maisonelle Moments | Personalized Gifts & Handmade Creations"**, a distinct description, canonical `/moments`.

### `/moments/category/[slug]`
- [ ] `generateStaticParams` from the MOMENTS categories. `notFound()` for unknown slugs.
- [ ] `ProductListingPage` with the occasion name and description.
- [ ] `generateMetadata`: e.g. "Engagement Gifts | Maisonelle Moments".

### `/moments/products/[slug]`
- [ ] `generateStaticParams` from the MOMENTS products.
- [ ] Render the shared `ProductDetailPage` with `businessType="MOMENTS"`. `notFound()` for unknown slugs or BEAUTY slugs.
- [ ] Show the `CustomizationForm` prominently (names, date, colors, message…), a live personalization preview summary, the lead time, and "Handmade" badges.
- [ ] Add to cart stores the full customization (task 06).
- [ ] `generateMetadata` plus Product JSON-LD.

## Acceptance criteria

- Every Moments route renders with the Moments theme, the shared header and footer, and the occasions secondary nav.
- A personalized product cannot be added without its required fields. Once added, the cart shows every entered value.
- After adding a Moments item and browsing `/beauty`, the item and its customization are still in the cart.
- Direct load and refresh work on every nested Moments route.
