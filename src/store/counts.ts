"use client";

import { selectItemCount, useCartStore } from "./cartStore";
import { useStoresHydrated } from "./hydration";
import { useWishlistStore } from "./wishlistStore";

/** Header badge counts (0 until the persisted stores have hydrated). */
export function useCartCount(): number {
  const count = useCartStore(selectItemCount);
  return useStoresHydrated() ? count : 0;
}

export function useWishlistCount(): number {
  const count = useWishlistStore((s) => s.entries.length);
  return useStoresHydrated() ? count : 0;
}
