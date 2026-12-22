"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "./cartStore";
import { useWishlistStore } from "./wishlistStore";

function subscribe(callback: () => void) {
  const unsubCart = useCartStore.persist.onFinishHydration(callback);
  const unsubWishlist = useWishlistStore.persist.onFinishHydration(callback);
  return () => {
    unsubCart();
    unsubWishlist();
  };
}

const getSnapshot = () =>
  useCartStore.persist.hasHydrated() && useWishlistStore.persist.hasHydrated();

/**
 * True once the persisted cart and wishlist have been loaded from localStorage.
 * Always false on the server and during the hydration pass, so markup matches.
 */
export function useStoresHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
