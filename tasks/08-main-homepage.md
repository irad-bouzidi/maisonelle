# 08 — Main Brand Homepage (`/`)

**Prerequisites:** 05, 07
**Spec refs:** §2 Main Brand, §6 (homepage title)

## Goal

Introduce MAISONELLE, present both businesses, feature products from both storefronts, and direct visitors to the two shopping experiences.

## Checklist

`src/app/page.tsx` (Server Component), with sections in `src/components/home/`:

- [ ] **Hero**: brand statement, a parent-brand visual, and two clear CTAs: "Shop Beauty" → `/beauty`, "Discover Moments" → `/moments`.
- [ ] **Two-worlds split**: two large side-by-side panels (stacked on mobile), each with a short pitch and a CTA:
  - Maisonelle Beauty: cosmetics and skincare (Beauty theme colors in the panel)
  - Maisonelle Moments: personalized gifts and handmade creations (Moments theme colors)
- [ ] **Featured from Beauty**: `getFeaturedProducts("BEAUTY", 4)` → `ProductGrid` and a "View all" link.
- [ ] **Featured from Moments**: `getFeaturedProducts("MOMENTS", 4)` → `ProductGrid` and a "View all" link.
- [ ] **Brand identity / story teaser**: short Maisonelle story with a link to `/about`.
- [ ] **How ordering works**: 3 steps (Add to cart → Fill details → Confirm on WhatsApp).
- [ ] **Trust strip**: delivery, handmade with care, WhatsApp support (links to `/shipping` and `/contact`).
- [ ] Optional: Instagram / testimonials section (placeholder).
- [ ] Metadata: title **"Maisonelle | Beauty, Gifts & Special Moments"**, a brand-level description, and canonical `/` (via the helpers from task 15).
- [ ] The page uses the neutral Maisonelle root theme, not Beauty or Moments.

## Acceptance criteria

- Both storefronts are reachable from the hero and from their panels.
- Featured products from both business types render, and their links go to the right storefront product URLs.
- Lighthouse on mobile: Performance ≥ 90, Accessibility ≥ 95, SEO = 100.
