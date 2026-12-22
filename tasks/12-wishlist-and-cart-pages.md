# 12 — Wishlist & Cart Pages

**Prerequisites:** 06, 07
**Spec refs:** §2 Shared Shopping Experience (`/cart`, `/wishlist`), §5

## Goal

Shared pages that show BEAUTY and MOMENTS items together.

## `/wishlist`: `src/app/wishlist/page.tsx`

- [ ] A client component reads `wishlistStore` and resolves the products (from the search index or a small server action / route).
- [ ] Group the items under "Maisonelle Beauty" and "Maisonelle Moments", or use one grid with a storefront badge on each card.
- [ ] Per item: remove; "Add to cart" (or "Personalize" → product page when customization is required).
- [ ] Empty state with CTAs to both storefronts.
- [ ] Metadata: "Wishlist | Maisonelle", with `robots: noindex`.

## `/cart`: `src/app/cart/page.tsx`

- [ ] Line items **grouped by storefront** (Beauty / Moments section headers).
- [ ] Each line shows: image, name (link back to the product URL), unit price, quantity stepper, line total, remove, and **every customization value** (label: value). The customization has an "Edit" link that reopens the product page with the values prefilled, or edits inline.
- [ ] Optional per-line note.
- [ ] Summary: subtotal, a delivery note ("calculated / confirmed on WhatsApp", see `/shipping`), and a **"Proceed to checkout"** button → `/checkout`.
- [ ] "Continue shopping" links to both `/beauty` and `/moments`.
- [ ] Empty state with CTAs to both storefronts.
- [ ] Handle hydration: show a skeleton until the store has rehydrated.
- [ ] Metadata: "Cart | Maisonelle", with `robots: noindex`.
- [ ] Optional: a mini-cart drawer that reuses the same `CartLineItem` component.

## Acceptance criteria

- A cart with one Beauty item and one personalized Moments item shows both, each with correct prices and all its customization details.
- Quantity changes update the totals instantly and persist after a reload.
- `CartLineItem` is one shared component, used by the page, the drawer and the checkout summary.
