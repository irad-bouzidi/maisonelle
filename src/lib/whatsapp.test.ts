import { describe, expect, it } from "vitest";
import type { CustomerDetails } from "@/lib/checkout";
import type { CartItem } from "@/types/cart";
import { buildOrderMessage, buildWhatsAppUrl, generateOrderReference } from "./whatsapp";

const serum: CartItem = {
  lineId: "b-001",
  productId: "b-001",
  slug: "hydrating-rose-serum",
  businessType: "BEAUTY",
  name: "Hydrating Rose Serum 30ml",
  image: "",
  unitPrice: 89,
  quantity: 1,
  customization: [],
};
const box: CartItem = {
  lineId: "m-001__x",
  productId: "m-001",
  slug: "engagement-keepsake-box",
  businessType: "MOMENTS",
  name: "Engagement Keepsake Box",
  image: "",
  unitPrice: 150,
  quantity: 1,
  customization: [
    { fieldId: "names", label: "Names", value: "Sara & Adam" },
    { fieldId: "date", label: "Date", value: "14/02/2027" },
    { fieldId: "color", label: "Color", value: "Blush" },
  ],
};
const customer: CustomerDetails = {
  fullName: "Amira Ben Ali",
  phone: "+216 22 333 444",
  city: "Tunis",
  address: "12 Rue de Marseille",
  preferredDate: "2027-02-10",
  note: "",
  consent: true,
};

describe("buildOrderMessage", () => {
  it("lists both storefronts, every customization value, the customer and the subtotal", () => {
    const msg = buildOrderMessage([serum, box], customer, { reference: "MSN-20261222-4821" });
    expect(msg).toContain("New Maisonelle Order — #MSN-20261222-4821");
    expect(msg).toContain("Name: Amira Ben Ali");
    expect(msg).toContain("City: Tunis | Address: 12 Rue de Marseille");
    expect(msg).toContain("Preferred date: 10/02/2027");
    expect(msg).toMatch(/✨ Maisonelle Beauty\n1\) Hydrating Rose Serum 30ml ×1 — /);
    expect(msg).toMatch(/💝 Maisonelle Moments\n2\) Engagement Keepsake Box ×1 — /);
    expect(msg).toContain("   • Names: Sara & Adam");
    expect(msg).toContain("   • Date: 14/02/2027");
    expect(msg).toContain("   • Color: Blush");
    expect(msg).toContain("https://shop.example.com/beauty/products/hydrating-rose-serum");
    expect(msg).toContain("https://shop.example.com/moments/products/engagement-keepsake-box");
    expect(msg).toMatch(/Subtotal: 239[.,\s]000/);
    expect(msg).toContain("Delivery: to be confirmed");
  });

  it("omits empty optional fields", () => {
    const msg = buildOrderMessage(
      [serum],
      { ...customer, preferredDate: "", note: "" },
      { reference: "R" },
    );
    expect(msg).not.toContain("Preferred date");
    expect(msg).not.toContain("Note:");
    expect(msg).not.toContain("Moments");
  });

  it("encodes special characters, emoji and Arabic text safely", () => {
    const arabic: CartItem = {
      ...box,
      customization: [{ fieldId: "names", label: "Names", value: "سارة & آدم 💍 #1?" }],
    };
    const msg = buildOrderMessage(
      [arabic],
      { ...customer, note: "Merci & شكرا" },
      { reference: "R" },
    );
    expect(msg).toContain("سارة & آدم 💍 #1?");
    const url = buildWhatsAppUrl(msg);
    expect(url.split("?text=")[1]).not.toMatch(/[ &#]/);
    expect(decodeURIComponent(new URL(url).searchParams.get("text") ?? "")).toBe(msg);
    expect(new URL(url).searchParams.get("text")).toBe(msg);
  });

  it("shortens links first, then descriptions, when the URL is too long", () => {
    const items = Array.from({ length: 12 }, (_, i) => ({
      ...box,
      lineId: `l${i}`,
      customization: [{ fieldId: "message", label: "Message", value: "x".repeat(150) }],
    }));
    const full = buildOrderMessage(items, customer, { reference: "R", maxUrlLength: 100_000 });
    expect(full).toContain("https://");
    const fullLength = buildWhatsAppUrl(full).length;

    const short = buildOrderMessage(items, customer, {
      reference: "R",
      maxUrlLength: fullLength - 1,
    });
    expect(short).not.toContain("https://");
    expect(short).toContain("/moments/products/engagement-keepsake-box");

    const shorter = buildOrderMessage(items, customer, { reference: "R", maxUrlLength: 1500 });
    expect(shorter).not.toContain("/moments/products/");
    expect(shorter).toContain("…");
    expect(shorter).toContain("12) Engagement Keepsake Box");
  });
});

describe("generateOrderReference", () => {
  it("uses the date and a 4-digit random part", () => {
    expect(generateOrderReference(new Date(2026, 11, 22), () => 0.4821)).toBe("MSN-20261222-4821");
  });
});
