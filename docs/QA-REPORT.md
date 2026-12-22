# Final QA report

Checked against [`tasks/17-final-qa-checklist.md`](../tasks/17-final-qa-checklist.md) and the spec
([`maisonelle.md`](../maisonelle.md)) on a **local production build** (`next build && next start`)
with `NEXT_PUBLIC_SITE_URL=https://shop.example.com`. Browser checks used headless Chromium
(Playwright) and Lighthouse.

Legend: ✅ verified · ⏳ needs the real deployment / devices (owner action)

## Architecture

- ✅ One app, one brand: `/` = Maisonelle, `/beauty` = Maisonelle Beauty, `/moments` = Maisonelle Moments.
- ✅ No domain hardcoded in `src/` (`npm run check:domain`, ESLint guard). `NEXT_PUBLIC_SITE_URL` is the only source.
- ⏳ One deployment per host on the existing domain: follow [`DEPLOYMENT.md`](../DEPLOYMENT.md).

## Routing (§2, §7)

- ✅ Every spec route exists and renders (49 URLs: the full sitemap + cart, checkout and wishlist).
- ✅ Unknown slugs and cross-storefront slugs return the branded 404 with **HTTP 404** (`dynamicParams = false`).
- ✅ Direct load of every nested route returns 200 (all catalog routes are prerendered).

## Navigation (§3)

- ✅ Main nav: Home, Beauty, Moments, About, Contact + Search, Wishlist, Cart actions.
- ✅ Beauty secondary nav: All, Skincare, Makeup, Haircare, Body, Fragrance, Gift Sets + Brands menu.
- ✅ Moments secondary nav: All gifts + 8 occasions.
- ✅ Switching storefronts is client-side and keeps the cart and wishlist.

## Visual identity (§4)

- ✅ Shared logo, typography, header, footer, tokens, cart, wishlist and WhatsApp flow.
- ✅ Beauty: ivory / beige / dusty rose, sharper corners. Moments: ivory / soft rose / muted gold, rounder, script accent.
- ✅ Text/background pairs pass WCAG AA (Lighthouse colour-contrast passes; ratios in PR #3).

## Shared commerce (§5)

- ✅ One repository, one `Product` model with `businessType` BEAUTY | MOMENTS.
- ✅ Scenario: skincare from `/beauty` + engagement gift (names + date + colour) from `/moments`, browse back and forth and reload: both lines and all customization values are kept.
- ✅ Checkout produces **one** WhatsApp message with both items, every customization value, the customer details and the subtotal; links use `NEXT_PUBLIC_SITE_URL`.

## SEO (§6)

- ✅ Every indexable page: canonical and `og:url` = site URL + path; absolute `og:image` on the configured domain; no duplicate titles or descriptions (all 46 sitemap URLs crawled).
- ✅ Titles: "Maisonelle | Beauty, Gifts & Special Moments", "Maisonelle Beauty | Cosmetics & Skincare", "Maisonelle Moments | Personalized Gifts & Handmade Creations". The three sections have distinct OG images.
- ✅ `/sitemap.xml` and `/robots.txt` are valid with absolute URLs; cart, checkout and wishlist are excluded and `noindex`. Previews output `Disallow: /`.
- ✅ JSON-LD parses on every page (Organization, WebSite, Product, CollectionPage/ItemList, BreadcrumbList, FAQPage).
- ⏳ Google Rich Results Test and OG debugger need the public URL.

## Deployment (§8)

- ✅ Vercel (zero-config) and Netlify (`netlify.toml`) configuration; env centralized and documented.
- ✅ CI (lint, typecheck, format, tests, domain guard, build) is green on `main`.
- ⏳ Real deploys + nested-route refresh on each host (checklist in `DEPLOYMENT.md` §5).

## Quality

Lighthouse (mobile emulation, local production build):

| Page                                        | Perf  | A11y | Best practices | SEO                          |
| ------------------------------------------- | ----- | ---- | -------------- | ---------------------------- |
| `/`                                         | 100   | 100  | 100            | 100                          |
| `/beauty`                                   | 100   | 100  | 100            | 100                          |
| `/moments`                                  | 100   | 100  | 100            | 100                          |
| `/beauty/products/hydrating-rose-serum`     | 100   | 100  | 100            | 100                          |
| `/moments/products/engagement-keepsake-box` | 100   | 100  | 100            | 100                          |
| `/faq`                                      | 100   | 100  | 100            | 100                          |
| `/cart`, `/checkout`                        | 90–91 | 100  | 100            | 66 (intentionally `noindex`) |

- ✅ **Keyboard-only walkthrough**: Home → Moments → Engagement → product → personalize (names, date, colour) → add to cart → cart → checkout → form + consent → "Send order on WhatsApp". The message contains every value.
- ✅ No console errors or hydration warnings on any of the 49 routes or during the flows.
- ✅ Unit tests: 35 passing (cart identity/totals/migration, customization, catalog, repository, search, WhatsApp message).
- ⏳ Real devices: iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari; WhatsApp app (mobile) vs WhatsApp Web (desktop).

## Fixes made during QA

- Zod runs in `jitless` mode: its `Function("")` probe violated the CSP (`script-src` without `'unsafe-eval'`).
- Parent-brand accent darkened to `#866548` (was 2.9:1 as text, now 5.0:1).
- Mobile gallery dots enlarged to 24 px touch targets.

## Open items for the business before launch

1. Set `NEXT_PUBLIC_SITE_URL` (existing domain) and `NEXT_PUBLIC_WHATSAPP_NUMBER` in the hosting dashboard.
2. Replace placeholder contact details in `src/config/site.ts`, product photos in `public/images`, and the sample catalog in `src/data`.
3. Review shipping/returns terms; legal review of privacy and terms; replace the placeholder testimonials.
4. Language: the site is in English with `fr-TN` price formatting. Multilingual routing (FR/AR) would be a separate project.
