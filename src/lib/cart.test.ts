import { describe, expect, it } from "vitest";
import type { CartCustomization, CartItem } from "@/types/cart";
import {
  buildLineId,
  cartItemCount,
  cartSubtotal,
  clampQuantity,
  itemsByBusinessType,
  unitPriceFor,
} from "./cart";

const c = (fieldId: string, value: string, priceDelta?: number): CartCustomization => ({
  fieldId,
  label: fieldId,
  value,
  priceDelta,
});

describe("line identity", () => {
  it("is the product id when there is no customization", () => {
    expect(buildLineId("m-001", [])).toBe("m-001");
    expect(buildLineId("m-001", [c("message", "   ")])).toBe("m-001");
  });

  it("is stable regardless of field order", () => {
    const a = buildLineId("m-001", [c("names", "Sara & Adam"), c("color", "blush")]);
    const b = buildLineId("m-001", [c("color", "blush"), c("names", "Sara & Adam")]);
    expect(a).toBe(b);
  });

  it("differs when customization differs", () => {
    const a = buildLineId("m-001", [c("names", "Sara & Adam")]);
    const b = buildLineId("m-001", [c("names", "Lina & Omar")]);
    expect(a).not.toBe(b);
  });
});

describe("prices and totals", () => {
  it("adds customization price deltas to the unit price", () => {
    expect(unitPriceFor(85, [c("shape", "heart", 10), c("initials", "S&A")])).toBe(95);
  });

  it("computes subtotal and count across business types", () => {
    const items = [
      { unitPrice: 89, quantity: 2, businessType: "BEAUTY" },
      { unitPrice: 95.5, quantity: 1, businessType: "MOMENTS" },
    ] as CartItem[];
    expect(cartSubtotal(items)).toBe(273.5);
    expect(cartItemCount(items)).toBe(3);
    const grouped = itemsByBusinessType(items);
    expect(grouped.BEAUTY).toHaveLength(1);
    expect(grouped.MOMENTS).toHaveLength(1);
  });

  it("avoids floating point drift", () => {
    const items = [{ unitPrice: 0.1, quantity: 3 }] as CartItem[];
    expect(cartSubtotal(items)).toBe(0.3);
  });
});

describe("clampQuantity", () => {
  it("keeps quantity within 1–99", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-5)).toBe(1);
    expect(clampQuantity(150)).toBe(99);
    expect(clampQuantity(2.6)).toBe(3);
    expect(clampQuantity(Number.NaN)).toBe(1);
  });
});
