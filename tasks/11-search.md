# 11 — Global Search

**Prerequisites:** 04, 05, 07
**Spec refs:** §3 (Search in the main navigation)

> **Decision needed:** the spec's route list has no `/search` page. To keep the route list exactly as specified, search is an **overlay / command palette** opened from the header. If a dedicated `/search` page is approved later, reuse the same search function and result components.

## Goal

Search across **both** storefronts from anywhere on the site.

## Checklist

- [ ] `SearchOverlay` (client), opened by the header search icon and by the `/` or `Ctrl/⌘+K` shortcuts.
- [ ] Data: one of the following:
  - **Option A (recommended for a static catalog):** build a lightweight search index at build time (name, brand, categories, tags, short description, businessType, slug, price, image), served as a static JSON route handler (e.g. `src/app/search-index.json/route.ts` with `dynamic = "force-static"`) and filtered on the client (simple scoring or `fuse.js`).
  - **Option B:** a Server Action that calls `searchProducts(query)`.
- [ ] Debounced input (≈200 ms), minimum 2 characters.
- [ ] Results **grouped** into "Maisonelle Beauty" and "Maisonelle Moments", each linking to its storefront product URL. Also show matching categories, occasions and brands.
- [ ] Empty state with suggestions (popular categories from both storefronts).
- [ ] Keyboard navigation (↑/↓/Enter/Esc), focus trap, `role="dialog"`, `aria-modal`, and a labelled input.
- [ ] Close the overlay on route change.

## Acceptance criteria

- Typing a beauty brand name returns Beauty products. Typing "engagement" returns the Moments occasion and products.
- Fully usable with the keyboard and a screen reader.
- No new route outside the spec, unless the `/search` page is approved.
