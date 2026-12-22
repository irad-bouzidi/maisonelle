# 17 — Final QA Checklist (spec compliance)

**Prerequisites:** all tasks
Run this against the **production** deployment on the existing domain, and again against a Netlify or Vercel preview.

## Architecture (Final Architecture Rule)
- [ ] One brand, one website, one domain, one deployment per host.
- [ ] `/` = Maisonelle, `/beauty` = Maisonelle Beauty, `/moments` = Maisonelle Moments.
- [ ] No domain hardcoded in the source. `NEXT_PUBLIC_SITE_URL` is the single source.

## Routing (§2, §7)
- [ ] Every route in the spec exists and renders: `/`, `/beauty`, `/beauty/category/[slug]`, `/beauty/brands/[slug]`, `/beauty/products/[slug]`, `/moments`, `/moments/category/[slug]`, `/moments/products/[slug]`, `/cart`, `/checkout`, `/wishlist`, `/about`, `/contact`, `/faq`, `/shipping`, `/returns`, `/privacy`, `/terms`.
- [ ] Unknown slugs and cross-storefront slugs return 404.
- [ ] A direct load and refresh of every nested route works.

## Navigation (§3)
- [ ] The main nav has Home, Beauty, Moments, About, Contact, Search, Wishlist, Cart.
- [ ] The Beauty secondary nav shows the cosmetics categories; the Moments secondary nav shows the gift occasions.
- [ ] Switching between storefronts keeps the cart and wishlist.

## Visual identity (§4)
- [ ] Shared logo, typography, header, footer, tokens, cart, wishlist and WhatsApp flow.
- [ ] Beauty looks elegant and clean (ivory / beige / dusty rose); Moments looks romantic and warm (rose / ivory / muted gold).
- [ ] It feels like one brand, not two separate websites.

## Shared commerce (§5)
- [ ] All products come from one repository with `businessType` BEAUTY | MOMENTS.
- [ ] **Scenario:** add a skincare product from `/beauty`, then a personalized engagement gift (names + date) from `/moments`, then browse back and forth and reload. Both items are still in the cart with the customization intact.
- [ ] Checkout produces **one** WhatsApp message with both items, all customization values, the customer details and the subtotal.

## SEO (§6)
- [ ] Every page has a canonical URL on the existing domain.
- [ ] Distinct titles: homepage "Maisonelle | Beauty, Gifts & Special Moments", Beauty "Maisonelle Beauty | Cosmetics & Skincare", Moments "Maisonelle Moments | Personalized Gifts & Handmade Creations".
- [ ] OG tags are present (check with an OG debugger).
- [ ] `/sitemap.xml` and `/robots.txt` are valid; cart, checkout and wishlist are excluded and noindexed.
- [ ] Product JSON-LD is valid (Rich Results Test); the category pages have their own metadata.

## Deployment (§8)
- [ ] Works on Vercel **and** Netlify.
- [ ] No separate deployments or domains for the storefronts.
- [ ] Env config is centralized and documented in `DEPLOYMENT.md`.

## Quality
- [ ] Lighthouse mobile on `/`, `/beauty`, `/moments` and one product page from each: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO = 100.
- [ ] Keyboard-only walkthrough: browse, personalize, add to cart, check out.
- [ ] No console errors or hydration warnings.
- [ ] Tested on iOS Safari, Android Chrome and desktop Chrome, Firefox and Safari.
- [ ] The WhatsApp link opens correctly on mobile (app) and desktop (WhatsApp Web).
