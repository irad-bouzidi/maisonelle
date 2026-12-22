# 04 — Shared Product Model & Repository

**Prerequisites:** 01, 02
**Spec refs:** §5 Shared E-Commerce Architecture

## Goal

A single product model and a single repository for both storefronts. Every product has a `businessType` of `BEAUTY` or `MOMENTS`.

## Checklist

### Types: `src/types/product.ts`
- [ ] Define:
  ```ts
  export type BusinessType = "BEAUTY" | "MOMENTS";

  export type CustomizationFieldType = "text" | "textarea" | "select" | "date" | "color";

  export interface CustomizationField {
    id: string;              // e.g. "names"
    label: string;           // e.g. "Names to engrave"
    type: CustomizationFieldType;
    required: boolean;
    maxLength?: number;
    options?: { value: string; label: string; priceDelta?: number }[];
    placeholder?: string;
    helpText?: string;
  }

  export interface ProductImage { src: string; alt: string; width: number; height: number; }

  export interface Product {
    id: string;
    slug: string;                 // unique per businessType
    businessType: BusinessType;
    name: string;
    shortDescription: string;
    description: string;          // rich text / markdown
    price: number;
    compareAtPrice?: number;
    images: ProductImage[];
    categorySlugs: string[];      // Beauty: cosmetic categories; Moments: occasions
    brandSlug?: string;           // BEAUTY only
    tags?: string[];
    inStock: boolean;
    featured?: boolean;           // used on the homepages
    customization?: CustomizationField[]; // mainly MOMENTS; supported for both
    leadTimeDays?: number;        // handmade production time (MOMENTS)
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
    description: string;          // used for the category page and its SEO
    image?: ProductImage;
    order: number;
  }

  export interface Brand { slug: string; name: string; description: string; logo?: ProductImage; }
  ```

### Seed data: `src/data/`
- [ ] `categories.ts`:
  - BEAUTY (example): skincare, makeup, haircare, body, fragrance, sets
  - MOMENTS occasions (example): engagement, wedding, birthday, baby, anniversary, eid-ramadan, graduation, custom
- [ ] `brands.ts`: 3–5 sample beauty brands.
- [ ] `products.ts`: at least 8 BEAUTY and 8 MOMENTS products, with several `featured`, and at least 2 MOMENTS products with `customization` fields (e.g. names, date, color choice).
- [ ] Placeholder images in `public/images/products/…`.

### Repository: `src/repositories/productRepository.ts`
- [ ] This module is the only place the UI gets data from. Keep it async so a CMS or DB can replace the data source later without touching the UI.
  ```ts
  getAllProducts(filter?: { businessType?: BusinessType }): Promise<Product[]>
  getProductBySlug(businessType: BusinessType, slug: string): Promise<Product | null>
  getProductById(id: string): Promise<Product | null>
  getProductsByCategory(businessType, categorySlug): Promise<Product[]>
  getProductsByBrand(brandSlug): Promise<Product[]>          // BEAUTY
  getFeaturedProducts(businessType?, limit?): Promise<Product[]>
  getRelatedProducts(product, limit?): Promise<Product[]>
  searchProducts(query: string): Promise<Product[]>           // both storefronts
  getCategories(businessType): Promise<Category[]>
  getCategory(businessType, slug): Promise<Category | null>
  getBrands(): Promise<Brand[]>
  getBrand(slug): Promise<Brand | null>
  ```
- [ ] Validate the seed data at build or dev time: slugs are unique per `businessType`, `brandSlug` exists, `categorySlugs` exist for that `businessType`, and BEAUTY products have no MOMENTS categories (and the reverse).

## Acceptance criteria

- Both storefronts get their data from the same repository functions, filtered only by `businessType`.
- No storefront-specific product types or duplicate repositories exist.
- Invalid seed data (e.g. a duplicate slug) throws a clear error in dev.
