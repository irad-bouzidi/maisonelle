"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { productPath } from "@/lib/urls";
import type { CatalogIndexProduct } from "@/types/catalog";
import type { WishlistEntry } from "@/types/cart";
import type { BusinessType } from "@/types/product";
import { useCartStore } from "./cartStore";

export const WISHLIST_STORAGE_KEY = "maisonelle-wishlist";

/** Product data needed to save a wishlist entry. */
export interface WishlistProductInput {
  id: string;
  slug: string;
  businessType: BusinessType;
  name: string;
  image: string;
  price: number;
  requiresCustomization: boolean;
}

interface WishlistState {
  entries: WishlistEntry[];
  toggle: (product: WishlistProductInput) => boolean;
  remove: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
  /**
   * Adds the product to the cart and removes it from the wishlist. Products that
   * require customization are not added: the caller should navigate to `redirectTo`.
   */
  moveToCart: (productId: string) => { moved: boolean; redirectTo?: string };
  reconcile: (catalog: CatalogIndexProduct[]) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      entries: [],

      toggle: (product) => {
        if (get().has(product.id)) {
          get().remove(product.id);
          return false;
        }
        const entry: WishlistEntry = {
          productId: product.id,
          businessType: product.businessType,
          slug: product.slug,
          addedAt: new Date().toISOString(),
          name: product.name,
          image: product.image,
          price: product.price,
          requiresCustomization: product.requiresCustomization,
        };
        set({ entries: [entry, ...get().entries] });
        return true;
      },

      remove: (productId) =>
        set({ entries: get().entries.filter((e) => e.productId !== productId) }),

      has: (productId) => get().entries.some((e) => e.productId === productId),

      clear: () => set({ entries: [] }),

      moveToCart: (productId) => {
        const entry = get().entries.find((e) => e.productId === productId);
        if (!entry) return { moved: false };
        if (entry.requiresCustomization) {
          return { moved: false, redirectTo: productPath(entry) };
        }
        useCartStore.getState().addItem(
          {
            id: entry.productId,
            slug: entry.slug,
            businessType: entry.businessType,
            name: entry.name,
            price: entry.price,
            image: entry.image,
          },
          1,
        );
        get().remove(productId);
        return { moved: true };
      },

      reconcile: (catalog) => {
        const byId = new Map(catalog.map((p) => [p.id, p]));
        set({
          entries: get()
            .entries.filter((e) => byId.get(e.productId)?.businessType === e.businessType)
            .map((e) => {
              const p = byId.get(e.productId)!;
              return {
                ...e,
                slug: p.slug,
                name: p.name,
                image: p.image,
                price: p.price,
                requiresCustomization: p.requiresCustomization,
              };
            }),
        });
      },
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ entries: state.entries }),
      skipHydration: true,
    },
  ),
);
