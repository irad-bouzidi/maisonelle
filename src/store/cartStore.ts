"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  buildLineId,
  cartItemCount,
  cartSubtotal,
  clampQuantity,
  itemsByBusinessType,
  normalizeCustomization,
  roundMoney,
  unitPriceFor,
} from "@/lib/cart";
import type { CatalogIndexProduct } from "@/types/catalog";
import type { CartCustomization, CartItem, CartProductInput } from "@/types/cart";

export const CART_STORAGE_KEY = "maisonelle-cart";
export const CART_STORAGE_VERSION = 1;

export interface CartState {
  items: CartItem[];
  addItem: (
    product: CartProductInput,
    quantity?: number,
    customization?: CartCustomization[],
  ) => CartItem;
  updateQuantity: (lineId: string, quantity: number) => void;
  updateCustomization: (lineId: string, customization: CartCustomization[]) => void;
  updateNote: (lineId: string, note: string) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
  /** Drops products that no longer exist and flags catalog price changes. */
  reconcile: (catalog: CatalogIndexProduct[]) => { removed: CartItem[]; repriced: CartItem[] };
  dismissPriceChange: (lineId: string) => void;
}

/** Merges lines that end up with the same lineId (e.g. after editing customization). */
function mergeLines(items: CartItem[]): CartItem[] {
  const merged = new Map<string, CartItem>();
  for (const item of items) {
    const existing = merged.get(item.lineId);
    if (existing) existing.quantity = clampQuantity(existing.quantity + item.quantity);
    else merged.set(item.lineId, { ...item });
  }
  return [...merged.values()];
}

/**
 * Persisted-state migrations. v0 (pre-release) stored `price` instead of
 * `unitPrice` and had no lineId.
 */
export function migrateCartState(persisted: unknown, version: number): { items: CartItem[] } {
  const state = (persisted ?? {}) as { items?: unknown[] };
  const rawItems = Array.isArray(state.items) ? state.items : [];
  if (version < 1) {
    const items = rawItems
      .map((raw) => raw as Partial<CartItem> & { price?: number })
      .filter((i) => i.productId && i.businessType && i.slug)
      .map((i) => {
        const customization = normalizeCustomization(i.customization ?? []);
        return {
          lineId: buildLineId(i.productId!, customization),
          productId: i.productId!,
          slug: i.slug!,
          businessType: i.businessType!,
          name: i.name ?? "",
          image: i.image ?? "",
          unitPrice: Number(i.unitPrice ?? i.price ?? 0),
          quantity: clampQuantity(Number(i.quantity ?? 1)),
          customization,
          note: i.note,
        } satisfies CartItem;
      });
    return { items: mergeLines(items) };
  }
  return { items: rawItems as CartItem[] };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1, customization = []) => {
        const clean = normalizeCustomization(customization);
        const lineId = buildLineId(product.id, clean);
        const existing = get().items.find((i) => i.lineId === lineId);
        if (existing) {
          const updated = { ...existing, quantity: clampQuantity(existing.quantity + quantity) };
          set({ items: get().items.map((i) => (i.lineId === lineId ? updated : i)) });
          return updated;
        }
        const item: CartItem = {
          lineId,
          productId: product.id,
          slug: product.slug,
          businessType: product.businessType,
          name: product.name,
          image: product.image,
          unitPrice: unitPriceFor(product.price, clean),
          quantity: clampQuantity(quantity),
          customization: clean,
        };
        set({ items: [...get().items, item] });
        return item;
      },

      updateQuantity: (lineId, quantity) =>
        set({
          items: get().items.map((i) =>
            i.lineId === lineId ? { ...i, quantity: clampQuantity(quantity) } : i,
          ),
        }),

      updateCustomization: (lineId, customization) =>
        set({
          items: mergeLines(
            get().items.map((i) => {
              if (i.lineId !== lineId) return i;
              const clean = normalizeCustomization(customization);
              const base = roundMoney(
                i.unitPrice - i.customization.reduce((s, c) => s + (c.priceDelta ?? 0), 0),
              );
              return {
                ...i,
                customization: clean,
                lineId: buildLineId(i.productId, clean),
                unitPrice: unitPriceFor(base, clean),
              };
            }),
          ),
        }),

      updateNote: (lineId, note) =>
        set({
          items: get().items.map((i) =>
            i.lineId === lineId ? { ...i, note: note.slice(0, 200) || undefined } : i,
          ),
        }),

      removeItem: (lineId) => set({ items: get().items.filter((i) => i.lineId !== lineId) }),

      clear: () => set({ items: [] }),

      reconcile: (catalog) => {
        const byId = new Map(catalog.map((p) => [p.id, p]));
        const removed: CartItem[] = [];
        const repriced: CartItem[] = [];
        const items: CartItem[] = [];
        for (const item of get().items) {
          const product = byId.get(item.productId);
          if (!product || product.businessType !== item.businessType) {
            removed.push(item);
            continue;
          }
          const expected = unitPriceFor(product.price, item.customization);
          let next: CartItem = {
            ...item,
            slug: product.slug,
            name: product.name,
            image: product.image,
          };
          if (expected !== item.unitPrice) {
            next = {
              ...next,
              unitPrice: expected,
              priceChange: { from: item.unitPrice, to: expected },
            };
            repriced.push(next);
          }
          items.push(next);
        }
        if (removed.length || repriced.length || items.some((i, idx) => i !== get().items[idx])) {
          set({ items });
        }
        return { removed, repriced };
      },

      dismissPriceChange: (lineId) =>
        set({
          items: get().items.map((i) =>
            i.lineId === lineId ? { ...i, priceChange: undefined } : i,
          ),
        }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: CART_STORAGE_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      migrate: migrateCartState,
      // Rehydrated on mount by <StoreHydration /> so SSR and first client render match.
      skipHydration: true,
    },
  ),
);

// Selectors
export const selectItemCount = (s: CartState) => cartItemCount(s.items);
export const selectSubtotal = (s: CartState) => cartSubtotal(s.items);
export const selectItemsByBusinessType = (s: CartState) => itemsByBusinessType(s.items);
export const selectHasBeauty = (s: CartState) => s.items.some((i) => i.businessType === "BEAUTY");
export const selectHasMoments = (s: CartState) => s.items.some((i) => i.businessType === "MOMENTS");
