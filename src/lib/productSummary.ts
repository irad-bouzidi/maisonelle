import "server-only";
import { getBrands, getCategories } from "@/repositories/productRepository";
import type { ProductSummary } from "@/types/catalog";
import { type Product, requiresCustomization } from "@/types/product";

/** Lookup tables used to denormalize brand and category names onto summaries. */
export async function getNameLookups() {
  const [beauty, moments, brands] = await Promise.all([
    getCategories("BEAUTY"),
    getCategories("MOMENTS"),
    getBrands(),
  ]);
  return {
    categoryName: new Map(
      [...beauty, ...moments].map((c) => [`${c.businessType}:${c.slug}`, c.name]),
    ),
    brandName: new Map(brands.map((b) => [b.slug, b.name])),
  };
}

type Lookups = Awaited<ReturnType<typeof getNameLookups>>;

export function toProductSummary(p: Product, { categoryName, brandName }: Lookups): ProductSummary {
  return {
    id: p.id,
    slug: p.slug,
    businessType: p.businessType,
    name: p.name,
    shortDescription: p.shortDescription,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    image: p.images[0]?.src ?? "",
    imageAlt: p.images[0]?.alt ?? p.name,
    brand: p.brandSlug ? brandName.get(p.brandSlug) : undefined,
    brandSlug: p.brandSlug,
    categories: p.categorySlugs.map((c) => categoryName.get(`${p.businessType}:${c}`) ?? c),
    tags: p.tags ?? [],
    inStock: p.inStock,
    requiresCustomization: requiresCustomization(p),
    personalizable: (p.customization?.length ?? 0) > 0,
    featured: p.featured ?? false,
    createdAt: p.createdAt,
  };
}

export async function toProductSummaries(products: Product[]): Promise<ProductSummary[]> {
  const lookups = await getNameLookups();
  return products.map((p) => toProductSummary(p, lookups));
}
