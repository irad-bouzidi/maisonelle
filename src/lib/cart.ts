import type { CartCustomization, CartItem } from "@/types/cart";
import type { BusinessType } from "@/types/product";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(quantity)));
}

/** FNV-1a 32-bit hash, rendered in base 36. Stable across sessions and browsers. */
export function stableHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/** Drops empty values so "not filled" never changes a line's identity. */
export function normalizeCustomization(customization: CartCustomization[]): CartCustomization[] {
  return customization.map((c) => ({ ...c, value: c.value.trim() })).filter((c) => c.value !== "");
}

/**
 * Same product + identical customization → same line (quantity increments).
 * Same product + different customization → a separate line.
 */
export function buildLineId(productId: string, customization: CartCustomization[]): string {
  const normalized = normalizeCustomization(customization);
  if (normalized.length === 0) return productId;
  const key = normalized
    .map((c) => `${c.fieldId}=${c.value}`)
    .sort()
    .join("\u0001");
  return `${productId}__${stableHash(key)}`;
}

export function customizationDelta(customization: CartCustomization[]): number {
  return customization.reduce((sum, c) => sum + (c.priceDelta ?? 0), 0);
}

export function unitPriceFor(basePrice: number, customization: CartCustomization[]): number {
  return roundMoney(basePrice + customizationDelta(customization));
}

export function roundMoney(amount: number): number {
  return Math.round(amount * 1000) / 1000;
}

export function lineTotal(item: Pick<CartItem, "unitPrice" | "quantity">): number {
  return roundMoney(item.unitPrice * item.quantity);
}

export function cartSubtotal(items: CartItem[]): number {
  return roundMoney(items.reduce((sum, item) => sum + lineTotal(item), 0));
}

export function cartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function itemsByBusinessType(items: CartItem[]): Record<BusinessType, CartItem[]> {
  return {
    BEAUTY: items.filter((i) => i.businessType === "BEAUTY"),
    MOMENTS: items.filter((i) => i.businessType === "MOMENTS"),
  };
}
