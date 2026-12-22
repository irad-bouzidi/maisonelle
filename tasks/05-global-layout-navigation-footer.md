# 05 — Root Layout, Unified Navigation & Footer

**Prerequisites:** 02, 03
**Spec refs:** §3 Navigation Architecture, §4 (shared logo, navigation, footer)

## Goal

One global header and footer shared by all routes. Storefront secondary navs are added in tasks 09 and 10.

## Checklist

### Navigation config: `src/config/navigation.ts`
- [ ] Main nav items (in order): **Home** `/`, **Beauty** `/beauty`, **Moments** `/moments`, **About** `/about`, **Contact** `/contact`.
- [ ] Action icons: **Search** (opens the overlay from task 11), **Wishlist** `/wishlist` (count badge), **Cart** `/cart` (count badge).
- [ ] Footer link groups:
  - Shop: Beauty, Moments
  - Help: FAQ, Shipping, Returns, Contact
  - Legal: Privacy, Terms
  - Maisonelle: About, social links (Instagram, WhatsApp)

### Header: `src/components/layout/Header.tsx`
- [ ] A Server Component shell, with client islands for the cart and wishlist badges and the search trigger.
- [ ] Logo on the left linking to `/`; main nav in the center; action icons on the right.
- [ ] Active link state via `usePathname()`. `/beauty/**` highlights Beauty and `/moments/**` highlights Moments.
- [ ] Sticky header, with a subtle background on scroll.
- [ ] Mobile: a hamburger opens a drawer with the same items. Keep the cart icon visible on mobile.
- [ ] Accessibility: `<nav aria-label="Main">`, focus-visible styles, keyboard-operable drawer (focus trap, closes on Esc), and a "Skip to content" link.
- [ ] Badge counts read from the shared store (task 06). Render them only after hydration to avoid an SSR mismatch.

### Footer: `src/components/layout/Footer.tsx`
- [ ] Link groups from the config, a short brand line, contact info from `siteConfig.contact`, and © year.
- [ ] A WhatsApp contact link built with the helper from task 13 (or a simple `wa.me` helper in `src/lib/whatsapp.ts`).

### Root layout: `src/app/layout.tsx`
- [ ] `<html lang=…>` with the font variables; `<body>` contains `Header`, `<main id="content">`, `Footer`.
- [ ] Default metadata (refined in task 15).
- [ ] Add a `Providers` client component if one is needed (e.g. a toast provider).

## Acceptance criteria

- The header and footer are identical on `/`, `/beauty/**`, `/moments/**` and the shared pages.
- Switching between Beauty and Moments is a client-side navigation with no full reload.
- The mobile drawer and all links work with the keyboard only.
