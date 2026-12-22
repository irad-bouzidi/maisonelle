# 06 — Shared Cart & Wishlist State

**Prerequisites:** 04
**Spec refs:** §3 (switch storefronts without losing cart and wishlist), §5 (shared cart, keep customization)

## Goal

One cart and one wishlist that hold BEAUTY and MOMENTS products together. They persist across navigation and reloads, and keep every customization detail.

## Checklist

### Types: `src/types/cart.ts`
- [ ] Define:
  ```ts
  export interface CartCustomization {
    fieldId: string;
    label: string;   // a snapshot of the field label, used in the WhatsApp message
    value: string;
    priceDelta?: number;
  }

  export interface CartItem {
    lineId: string;              // productId + hash(customization), see below
    productId: string;
    slug: string;
    businessType: BusinessType;
    name: string;                // snapshot
    image: string;               // snapshot
    unitPrice: number;           // base price + customization deltas, snapshot at add time
    quantity: number;
    customization: CartCustomization[];
    note?: string;               // optional free-text note per item
  }
  ```

### Cart store: `src/store/cartStore.ts` (zustand + `persist`)
- [ ] Persist to `localStorage` under the key `maisonelle-cart`, with a `version` and a `migrate` function.
- [ ] Actions: `addItem(product, quantity, customization)`, `updateQuantity(lineId, qty)`, `updateCustomization(lineId, customization)`, `removeItem(lineId)`, `clear()`.
- [ ] **Line identity:** the same product with **different** customization creates **separate** lines; the same product with identical customization increments the quantity. Build `lineId` from `productId` plus a stable hash of the sorted customization values.
- [ ] Selectors: `itemCount`, `subtotal`, `itemsByBusinessType` (used for grouping in the cart and the WhatsApp message), and `hasBeauty` / `hasMoments`.
- [ ] Clamp quantity to 1–99.

### Wishlist store: `src/store/wishlistStore.ts`
- [ ] Persist under `maisonelle-wishlist`. Store `{ productId, businessType, slug, addedAt }[]`.
- [ ] Actions: `toggle(product)`, `remove(productId)`, `has(productId)`, `clear()`, `moveToCart(productId)`. Products that require customization redirect to the product page instead of being added directly.

### Hydration & sync
- [ ] Add a `useHydrated()` hook or the zustand `onRehydrateStorage` flag so server and client markup match.
- [ ] Sync across browser tabs by listening to the `storage` event and rehydrating.
- [ ] On load, re-check the stored items against the repository: drop products that no longer exist and flag price changes.

### Feedback
- [ ] Show a toast or mini-cart drawer when an item is added ("Added to cart · View cart").

## Acceptance criteria

- Adding a Beauty skincare product, going to `/moments` and adding a personalized engagement gift leaves **both** items in the cart, with all customization fields intact.
- A reload or opening a new tab keeps the cart and wishlist.
- The same Moments product added twice with different names gives 2 separate lines.
- No hydration warnings in the console.
- Unit tests (Vitest) cover line identity, totals with price deltas, quantity clamping and persistence migration.
