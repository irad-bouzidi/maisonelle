import { beforeEach, describe, expect, it } from "vitest";
import { installMemoryStorage } from "../../test/memoryStorage";

const storage = installMemoryStorage();
const { CART_STORAGE_KEY, migrateCartState, selectSubtotal, useCartStore } =
  await import("./cartStore");

const serum = {
  id: "b-001",
  slug: "hydrating-rose-serum",
  businessType: "BEAUTY" as const,
  name: "Hydrating Rose Serum 30ml",
  price: 89,
  image: "/a.webp",
};
const box = {
  id: "m-001",
  slug: "engagement-keepsake-box",
  businessType: "MOMENTS" as const,
  name: "Engagement Keepsake Box",
  price: 150,
  image: "/b.webp",
};
const names = (value: string) => [
  { fieldId: "names", label: "Names to engrave", value },
  { fieldId: "date", label: "Engagement date", value: "2027-02-14" },
  { fieldId: "color", label: "Colour", value: "Blush", priceDelta: 5 },
];

beforeEach(() => {
  useCartStore.getState().clear();
  storage.clear();
});

describe("cart store", () => {
  it("holds Beauty and Moments items together with their customization", () => {
    useCartStore.getState().addItem(serum, 1);
    useCartStore.getState().addItem(box, 1, names("Sara & Adam"));
    const { items } = useCartStore.getState();
    expect(items.map((i) => i.businessType)).toEqual(["BEAUTY", "MOMENTS"]);
    expect(items[1].customization.map((c) => c.value)).toEqual([
      "Sara & Adam",
      "2027-02-14",
      "Blush",
    ]);
    expect(items[1].unitPrice).toBe(155);
    expect(selectSubtotal(useCartStore.getState())).toBe(244);
  });

  it("creates separate lines for different customization and merges identical ones", () => {
    const add = useCartStore.getState().addItem;
    add(box, 1, names("Sara & Adam"));
    add(box, 1, names("Lina & Omar"));
    add(box, 2, names("Sara & Adam"));
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(2);
    expect(items[0].quantity).toBe(3);
  });

  it("clamps quantities", () => {
    const item = useCartStore.getState().addItem(serum, 120);
    expect(item.quantity).toBe(99);
    useCartStore.getState().updateQuantity(item.lineId, 0);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it("persists to localStorage under the versioned key", () => {
    useCartStore.getState().addItem(box, 1, names("Sara & Adam"));
    const saved = JSON.parse(storage.getItem(CART_STORAGE_KEY)!);
    expect(saved.version).toBe(1);
    expect(saved.state.items[0].customization[0].value).toBe("Sara & Adam");
  });

  it("re-keys a line when its customization is edited, merging duplicates", () => {
    const add = useCartStore.getState().addItem;
    const a = add(box, 1, names("Sara & Adam"));
    add(box, 1, names("Lina & Omar"));
    useCartStore.getState().updateCustomization(a.lineId, names("Lina & Omar"));
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
    expect(items[0].unitPrice).toBe(155);
  });

  it("reconciles with the catalog: drops missing products and flags price changes", () => {
    useCartStore.getState().addItem(serum, 1);
    useCartStore.getState().addItem(box, 1, names("Sara & Adam"));
    const { removed, repriced } = useCartStore
      .getState()
      .reconcile([{ ...serum, price: 95 } as never]);
    expect(removed.map((i) => i.productId)).toEqual(["m-001"]);
    expect(repriced[0].priceChange).toEqual({ from: 89, to: 95 });
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});

describe("persistence migration", () => {
  it("migrates v0 items (price → unitPrice, adds lineId, merges duplicates)", () => {
    const v0 = {
      items: [
        {
          productId: "m-001",
          slug: "x",
          businessType: "MOMENTS",
          name: "Box",
          price: 150,
          quantity: 1,
          customization: [{ fieldId: "names", label: "Names", value: "A" }],
        },
        {
          productId: "m-001",
          slug: "x",
          businessType: "MOMENTS",
          name: "Box",
          price: 150,
          quantity: 2,
          customization: [{ fieldId: "names", label: "Names", value: "A" }],
        },
        { slug: "broken" },
      ],
    };
    const { items } = migrateCartState(v0, 0);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ unitPrice: 150, quantity: 3 });
    expect(items[0].lineId).toMatch(/^m-001__/);
  });

  it("passes current-version state through", () => {
    const state = { items: [{ lineId: "b-001", productId: "b-001" }] };
    expect(migrateCartState(state, 1).items).toHaveLength(1);
  });
});
