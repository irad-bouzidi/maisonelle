# MAISONELLE — Domain and Storefront Architecture Update

## 1. Domain Strategy

IMPORTANT: An existing domain name is already owned by the business.

Do not purchase, register, or configure a new domain.

Use the existing domain as the single primary domain for the entire Maisonelle platform.

Configure the production URL through:

NEXT_PUBLIC_SITE_URL=https://YOUR_EXISTING_DOMAIN

Do not hardcode the actual domain throughout the application.

Use centralized URL configuration.

## 2. Website Routing

The application must use the following URL structure:

### Main Brand

`/`

The main Maisonelle homepage.

Purpose:

- Introduce Maisonelle.
- Present both businesses.
- Feature selected products from both storefronts.
- Communicate the brand identity.
- Direct visitors to the two shopping experiences.

### Storefront 1: Maisonelle Beauty

`/beauty`

Dedicated cosmetics and skincare storefront.

Subroutes:

- `/beauty` — Beauty homepage and product catalog.
- `/beauty/category/[slug]` — Beauty category.
- `/beauty/brands/[slug]` — Products by brand.
- `/beauty/products/[slug]` — Beauty product details.

### Storefront 2: Maisonelle Moments

`/moments`

Dedicated personalized gifts and handmade creations storefront.

Subroutes:

- `/moments` — Moments homepage and product catalog.
- `/moments/category/[slug]` — Products by occasion/category.
- `/moments/products/[slug]` — Personalized product details.

### Shared Shopping Experience

- `/cart` — Shared shopping cart.
- `/checkout` — Customer details and WhatsApp order preparation.
- `/wishlist` — Shared wishlist.
- `/about` — Maisonelle story.
- `/contact` — Contact information.
- `/faq` — Frequently asked questions.
- `/shipping` — Delivery information.
- `/returns` — Return policy.
- `/privacy` — Privacy policy.
- `/terms` — Terms and conditions.

## 3. Navigation Architecture

Create a unified global navigation system.

The main navigation should contain:

- Home
- Beauty
- Moments
- About
- Contact
- Search
- Wishlist
- Shopping cart

The Beauty storefront should have its own secondary navigation for cosmetics categories.

The Moments storefront should have its own secondary navigation for gift occasions.

Users must be able to switch between Beauty and Moments without losing their cart contents or wishlist.

## 4. Visual Identity

Maintain one parent brand: MAISONELLE.

However, the two storefronts should have slightly different visual personalities.

Maisonelle Beauty:

- Elegant.
- Clean.
- Premium skincare aesthetic.
- Product-focused layouts.
- Soft ivory, beige, and dusty rose.

Maisonelle Moments:

- Romantic.
- Creative.
- Warm.
- Handmade aesthetic.
- Soft rose, ivory, and muted gold.

Both must share:

- Main logo.
- Typography system.
- Navigation.
- Footer.
- Global design tokens.
- Shopping cart.
- Wishlist.
- WhatsApp ordering system.

Do not create two independent websites.

## 5. Shared E-Commerce Architecture

Products from both storefronts must use the same product repository and common product model.

Every product must contain a businessType:

- BEAUTY
- MOMENTS

The shared cart must support products from both business types.

Example:

A customer can add:

- One skincare product from `/beauty`.
- One personalized engagement gift from `/moments`.

Both products must appear in the same cart and be included in a single WhatsApp order message.

The cart must retain all product customization details when navigating between storefronts.

## 6. SEO and URL Requirements

Use the existing domain as the canonical domain.

Examples:

`https://YOUR_EXISTING_DOMAIN/`

`https://YOUR_EXISTING_DOMAIN/beauty`

`https://YOUR_EXISTING_DOMAIN/moments`

Implement:

- Canonical URLs.
- Page-specific metadata.
- Open Graph metadata.
- Sitemap.
- robots.txt.
- Product structured data.
- Appropriate category metadata.

Ensure the two storefronts have distinct SEO descriptions and titles.

Example:

Homepage title:
Maisonelle | Beauty, Gifts & Special Moments

Beauty title:
Maisonelle Beauty | Cosmetics & Skincare

Moments title:
Maisonelle Moments | Personalized Gifts & Handmade Creations

## 7. Technical Routing Requirements

Use Next.js App Router.

Organize routes under:

src/app/
page.tsx
beauty/
page.tsx
category/
[slug]/
page.tsx
brands/
[slug]/
page.tsx
products/
[slug]/
page.tsx
moments/
page.tsx
category/
[slug]/
page.tsx
products/
[slug]/
page.tsx
cart/
page.tsx
checkout/
page.tsx
wishlist/
page.tsx
about/
page.tsx
contact/
page.tsx
faq/
page.tsx
shipping/
page.tsx
returns/
page.tsx
privacy/
page.tsx
terms/
page.tsx

Use shared components and layouts wherever appropriate.

Avoid duplicated implementations for similar product functionality.

## 8. Deployment Requirements

Deploy the same Next.js application to the existing domain.

Support Vercel and Netlify.

Do not create separate deployments or separate domains for Beauty and Moments.

Both storefronts must work under the same domain.

Keep environment-specific configuration centralized.

Ensure direct navigation and browser refresh work correctly on nested routes.

---

## Final Architecture Rule

MAISONELLE is ONE BRAND, ONE WEBSITE, ONE DOMAIN, ONE SHARED SHOPPING CART, and TWO DISTINCT STOREFRONTS.

- `/` = Maisonelle
- `/beauty` = Maisonelle Beauty
- `/moments` = Maisonelle Moments

Do not deviate from this architecture.
