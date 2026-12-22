# Maisonelle — Implementation Task Plan

Source spec: [`../maisonelle.md`](../maisonelle.md)

> **Final Architecture Rule:** ONE brand, ONE website, ONE domain, ONE shared cart, TWO distinct storefronts.
> `/` = Maisonelle · `/beauty` = Maisonelle Beauty · `/moments` = Maisonelle Moments

## How to use these files

- Do the tasks **in order**. Each file lists its prerequisites.
- Every task has a **Checklist** (tick boxes as you go) and **Acceptance criteria** (the step is done only when all pass).
- Do not add routes, domains or deployments the spec does not list.

## Task order

| # | File | Summary |
|---|------|---------|
| 01 | [01-project-setup.md](01-project-setup.md) | Next.js App Router + TypeScript + Tailwind scaffold, folder structure |
| 02 | [02-site-config-and-env.md](02-site-config-and-env.md) | Centralized URL / env config (`NEXT_PUBLIC_SITE_URL`) |
| 03 | [03-design-tokens-and-theming.md](03-design-tokens-and-theming.md) | Global tokens, typography, Beauty and Moments themes |
| 04 | [04-product-model-and-repository.md](04-product-model-and-repository.md) | Shared product model with `businessType`, repository, seed data |
| 05 | [05-global-layout-navigation-footer.md](05-global-layout-navigation-footer.md) | Root layout, unified header, footer |
| 06 | [06-cart-and-wishlist-state.md](06-cart-and-wishlist-state.md) | Shared persisted cart and wishlist, customization retention |
| 07 | [07-shared-product-components.md](07-shared-product-components.md) | Reusable product UI (card, grid, gallery, customization form…) |
| 08 | [08-main-homepage.md](08-main-homepage.md) | `/`: the brand homepage |
| 09 | [09-beauty-storefront.md](09-beauty-storefront.md) | `/beauty` and its category, brand and product routes |
| 10 | [10-moments-storefront.md](10-moments-storefront.md) | `/moments` and its category and product routes |
| 11 | [11-search.md](11-search.md) | Global search (from the main nav) |
| 12 | [12-wishlist-and-cart-pages.md](12-wishlist-and-cart-pages.md) | `/wishlist` and `/cart` |
| 13 | [13-checkout-and-whatsapp-order.md](13-checkout-and-whatsapp-order.md) | `/checkout`: customer details and the WhatsApp order message |
| 14 | [14-content-pages.md](14-content-pages.md) | about, contact, faq, shipping, returns, privacy, terms |
| 15 | [15-seo.md](15-seo.md) | Canonicals, metadata, OG, sitemap, robots, JSON-LD |
| 16 | [16-deployment.md](16-deployment.md) | Vercel and Netlify on the existing domain |
| 17 | [17-final-qa-checklist.md](17-final-qa-checklist.md) | End-to-end acceptance checks against the spec |

## Open questions (answer before or during implementation)

1. **Existing domain**: the actual value for `NEXT_PUBLIC_SITE_URL` (set only in env, never hardcoded).
2. **WhatsApp business number** used to receive orders.
3. **Currency and price format** (the code keeps them configurable in the site config).
4. **Language(s)**: single language, or multilingual (e.g. FR / AR / EN)? This affects routing, so decide early. The spec routes have no locale prefix.
5. **Product data source**: a static TypeScript/JSON seed for now, or a headless CMS later? The repository layer (task 04) is built so the source can change without touching the UI.
6. **Search**: the spec lists Search in the nav but no `/search` route. These tasks build it as an overlay/modal to keep the route list exactly as specified. Confirm, or approve adding `/search`.
7. **Real content**: product photos, copy for the About and policy pages, FAQ entries, logo files.

## Conventions

- `src/` directory, App Router, TypeScript strict mode.
- Server Components by default; `"use client"` only for interactive pieces (cart, wishlist, forms, search).
- Every absolute URL goes through the helper from task 02. No literal domain strings anywhere.
- One implementation per product feature, shared between both storefronts and parameterized by `businessType`.
