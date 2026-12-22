import type { BusinessType } from "@/types/product";

/** Lightweight product entry shipped to the client (search, wishlist, cart sync). */
export interface CatalogIndexProduct {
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
}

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
  products: CatalogIndexProduct[];
  categories: CatalogIndexCategory[];
  brands: CatalogIndexBrand[];
}
