# 13 — Checkout & WhatsApp Order

**Prerequisites:** 02, 06, 12
**Spec refs:** §2 (`/checkout`: customer details + WhatsApp order preparation), §4 (shared WhatsApp ordering), §5 (a single message for both business types)

## Goal

Collect the customer's details and generate **one** WhatsApp message containing every cart item from both storefronts, with all customization details.

## Checklist

### Checkout page: `src/app/checkout/page.tsx`
- [ ] Redirect to `/cart`, or show an empty state, when the cart is empty.
- [ ] Customer form (client, validated with zod):
  - Full name (required)
  - Phone (required, with format validation)
  - City / governorate (required) and address (required)
  - Delivery preference / desired date (optional; useful for Moments occasions)
  - Order note (optional)
  - Consent checkbox: agrees to the Terms and Privacy (links to `/terms` and `/privacy`)
- [ ] Order summary (read-only `CartLineItem`s grouped by storefront, with the subtotal).
- [ ] Save the form data to `sessionStorage` so a reload doesn't lose it.

### WhatsApp message builder: `src/lib/whatsapp.ts`
- [ ] `buildOrderMessage(cart, customer): string`, a pure function. Example output:
  ```
  🛍️ New Maisonelle Order — #MSN-20261222-4821

  👤 Customer
  Name: …
  Phone: …
  City: … | Address: …
  Preferred date: …

  ✨ Maisonelle Beauty
  1) Hydrating Serum 30ml ×1 — 89.000 TND
     /beauty/products/hydrating-serum

  💝 Maisonelle Moments
  2) Engagement Keepsake Box ×1 — 150.000 TND
     • Names: Sara & Adam
     • Date: 14/02/2027
     • Color: Blush
     /moments/products/engagement-keepsake-box

  Subtotal: 239.000 TND
  Delivery: to be confirmed

  📝 Note: …
  ```
  - Product links built with `absoluteUrl(productPath(...))`, never a hardcoded domain.
  - Prices via `formatPrice`.
  - Order reference: a short generated ID (date + random) for tracking.
- [ ] `buildWhatsAppUrl(message): string` returns `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`.
- [ ] Guard against message length (URL limits): if the message is very long, shorten the product links first and then the descriptions.

### Submit flow
- [ ] "Send order on WhatsApp" opens the WhatsApp URL (`window.location.href` on mobile, a new tab on desktop).
- [ ] After opening, show a confirmation state ("Your order is ready in WhatsApp, just press send") with the order reference, plus a "Clear cart" or "Keep cart" option. Don't clear the cart automatically before the user has confirmed.
- [ ] A "Copy order text" fallback button in case WhatsApp doesn't open.
- [ ] Metadata: "Checkout | Maisonelle", with `robots: noindex`.

### Tests
- [ ] Unit tests for `buildOrderMessage`: mixed cart, customization rendering, special characters / emoji / Arabic text encoding, empty optional fields omitted.

## Acceptance criteria

- A mixed cart (Beauty skincare + a personalized Moments engagement gift) produces **one** WhatsApp message listing both items with all customization values, the customer details and the subtotal.
- The message's links use `NEXT_PUBLIC_SITE_URL`.
- The form can't be submitted with invalid required fields.
