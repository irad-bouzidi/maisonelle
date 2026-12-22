export type BusinessType = "BEAUTY" | "MOMENTS";

export const BUSINESS_TYPES: readonly BusinessType[] = ["BEAUTY", "MOMENTS"] as const;

export type CustomizationFieldType = "text" | "textarea" | "select" | "date" | "color";

export interface CustomizationOption {
  value: string;
  label: string;
  priceDelta?: number;
  /** Swatch colour for `color` fields (CSS colour). */
  swatch?: string;
}

export interface CustomizationField {
  id: string; // e.g. "names"
  label: string; // e.g. "Names to engrave"
  type: CustomizationFieldType;
  required: boolean;
  maxLength?: number;
  options?: CustomizationOption[];
  placeholder?: string;
  helpText?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string; // unique per businessType
  businessType: BusinessType;
  name: string;
  shortDescription: string;
  description: string; // plain text, paragraphs separated by blank lines
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  categorySlugs: string[]; // Beauty: cosmetic categories; Moments: occasions
  brandSlug?: string; // BEAUTY only
  tags?: string[];
  inStock: boolean;
  featured?: boolean; // used on the homepages
  customization?: CustomizationField[]; // mainly MOMENTS; supported for both
  leadTimeDays?: number; // handmade production time (MOMENTS)
  // Beauty-specific optional attributes
  ingredients?: string;
  howToUse?: string;
  volume?: string;
  seo?: { title?: string; description?: string };
  createdAt: string;
}

export interface Category {
  slug: string;
  businessType: BusinessType;
  name: string;
  description: string; // used for the category page and its SEO
  image?: ProductImage;
  order: number;
}

export interface Brand {
  slug: string;
  name: string;
  description: string;
  logo?: ProductImage;
}

/** True when the product has at least one required customization field. */
export function requiresCustomization(product: Pick<Product, "customization">): boolean {
  return product.customization?.some((field) => field.required) ?? false;
}
