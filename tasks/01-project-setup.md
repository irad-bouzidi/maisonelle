# 01 — Project Setup

**Prerequisites:** none
**Spec refs:** §7 Technical Routing Requirements, §8 Deployment

## Goal

Create a single Next.js (App Router) application with the base folder structure that all later tasks build on.

## Checklist

- [ ] Initialize the git repository.
- [ ] Scaffold the app:
  ```bash
  npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
  ```
- [ ] Turn on TypeScript `strict` in `tsconfig.json`.
- [ ] Add Prettier (plus `prettier-plugin-tailwindcss`) and an `.editorconfig`.
- [ ] Add scripts to `package.json`: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `format`.
- [ ] Pin the Node version (`.nvmrc` and `"engines"` in `package.json`) so it matches Vercel and Netlify.
- [ ] Install the base dependencies:
  - `zustand` (cart and wishlist state, task 06)
  - `zod` (env and checkout form validation)
  - `clsx` + `tailwind-merge` (a `cn()` helper)
  - `lucide-react` (icons), or another icon set
- [ ] Create the folder skeleton:
  ```
  src/
    app/                      # routes only (see list below)
    components/
      layout/                 # Header, Footer, nav pieces
      product/                # shared product UI
      cart/                   # cart UI
      ui/                     # primitives (Button, Input, Badge…)
    config/                   # site config, env, navigation
    lib/                      # helpers (urls, format, whatsapp, seo)
    data/                     # seed product data
    repositories/             # product repository
    store/                    # zustand stores
    types/                    # shared TS types
  public/
    images/
  ```
- [ ] Create empty placeholder `page.tsx` files for **every** route in spec §7 so the route tree exists from day one:
  ```
  src/app/page.tsx
  src/app/beauty/page.tsx
  src/app/beauty/category/[slug]/page.tsx
  src/app/beauty/brands/[slug]/page.tsx
  src/app/beauty/products/[slug]/page.tsx
  src/app/moments/page.tsx
  src/app/moments/category/[slug]/page.tsx
  src/app/moments/products/[slug]/page.tsx
  src/app/cart/page.tsx
  src/app/checkout/page.tsx
  src/app/wishlist/page.tsx
  src/app/about/page.tsx
  src/app/contact/page.tsx
  src/app/faq/page.tsx
  src/app/shipping/page.tsx
  src/app/returns/page.tsx
  src/app/privacy/page.tsx
  src/app/terms/page.tsx
  ```
- [ ] Add `src/app/not-found.tsx` (a branded 404 page).
- [ ] Add a `.gitignore` that covers `.env*.local`, `.next`, `node_modules` and `.netlify`.

## Acceptance criteria

- `npm run dev` starts, and every route above renders its placeholder.
- `npm run build`, `npm run lint` and `npm run typecheck` pass.
- The route tree matches spec §7 exactly, with no extra routes.
