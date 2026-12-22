import type { BusinessType } from "@/types/product";

/**
 * Lightweight, serializable product summary: what product cards render and what
 * the client catalog index ships (search, wishlist, cart sync).
 */
export interface ProductSummary {
  id: string;
  slug: string;
  businessType: BusinessType;
  name: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  imageAlt: string;
  brand?: string;
  brandSlug?: string;
  categories: string[]; // category names
  tags: string[];
  inStock: boolean;
  requiresCustomization: boolean;
  personalizable: boolean;
  featured: boolean;
  createdAt: string;
}

/** Alias used by client sync code. */
export type CatalogIndexProduct = ProductSummary;

export interface CatalogIndexCategory {
  slug: string;
  businessType: BusinessType;
  name: string;
}

export interface CatalogIndexBrand {
  slug: string;
  name: string;
}

export interface CatalogIndex {
  products: ProductSummary[];
  categories: CatalogIndexCategory[];
  brands: CatalogIndexBrand[];
}
