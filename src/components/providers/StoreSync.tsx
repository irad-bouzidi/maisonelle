"use client";

import { useEffect } from "react";
import { loadCatalogIndex } from "@/lib/catalogClient";
import { CART_STORAGE_KEY, useCartStore } from "@/store/cartStore";
import { toast } from "@/store/toastStore";
import { WISHLIST_STORAGE_KEY, useWishlistStore } from "@/store/wishlistStore";

/**
 * - Rehydrates the persisted stores after mount (no SSR mismatch).
 * - Keeps browser tabs in sync through the `storage` event.
 * - Re-checks stored items against the catalog: drops removed products and
 *   flags price changes.
 */
export function StoreSync() {
  useEffect(() => {
    let cancelled = false;

    Promise.all([useCartStore.persist.rehydrate(), useWishlistStore.persist.rehydrate()])
      .then(() => loadCatalogIndex())
      .then((catalog) => {
        if (cancelled) return;
        const { removed } = useCartStore.getState().reconcile(catalog.products);
        useWishlistStore.getState().reconcile(catalog.products);
        if (removed.length) {
          const many = removed.length > 1;
          toast({
            title: "Your cart was updated",
            description: `${removed.length} item${many ? "s" : ""} no longer available ${many ? "were" : "was"} removed.`,
          });
        }
      })
      .catch(() => {
        // Offline or index unavailable: keep the stored items as they are.
      });

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) void useCartStore.persist.rehydrate();
      if (event.key === WISHLIST_STORAGE_KEY) void useWishlistStore.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return null;
}
