import type { BusinessType } from "@/types/product";

export interface CartCustomization {
  fieldId: string;
  label: string; // a snapshot of the field label, used in the WhatsApp message
  value: string;
  priceDelta?: number;
}

export interface CartItem {
  lineId: string; // productId + hash(customization)
  productId: string;
  slug: string;
  businessType: BusinessType;
  name: string; // snapshot
  image: string; // snapshot
  unitPrice: number; // base price + customization deltas, snapshot at add time
  quantity: number;
  customization: CartCustomization[];
  note?: string; // optional free-text note per item
  /** Set when the catalog price changed since the item was added. */
  priceChange?: { from: number; to: number };
}

/** The minimum product data the cart needs to create a line. */
export interface CartProductInput {
  id: string;
  slug: string;
  businessType: BusinessType;
  name: string;
  price: number;
  image: string;
}

export interface WishlistEntry {
  productId: string;
  businessType: BusinessType;
  slug: string;
  addedAt: string;
  // Snapshots so the wishlist renders instantly; refreshed from the catalog index.
  name: string;
  image: string;
  price: number;
  requiresCustomization: boolean;
}
