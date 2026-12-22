import "server-only";
import { brands as brandData } from "@/data/brands";
import { categories as categoryData } from "@/data/categories";
import { products as productData } from "@/data/products";
import { assertValidCatalog } from "@/data/validate";
import type { Brand, BusinessType, Category, Product } from "@/types/product";

/**
 * The single product repository for both storefronts. The UI only gets
 * catalog data from here. Every function is async so the static seed can be
 * replaced by a CMS or database without touching the UI.
 */

assertValidCatalog(productData, categoryData, brandData);

const byFeaturedThenNewest = (a: Product, b: Product) =>
  Number(b.featured ?? false) - Number(a.featured ?? false) ||
  b.createdAt.localeCompare(a.createdAt);

export async function getAllProducts(filter?: { businessType?: BusinessType }): Promise<Product[]> {
  return productData
    .filter((p) => !filter?.businessType || p.businessType === filter.businessType)
    .sort(byFeaturedThenNewest);
}

export async function getProductBySlug(
  businessType: BusinessType,
  slug: string,
): Promise<Product | null> {
  return productData.find((p) => p.businessType === businessType && p.slug === slug) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  return productData.find((p) => p.id === id) ?? null;
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const wanted = new Set(ids);
  return productData.filter((p) => wanted.has(p.id));
}

export async function getProductsByCategory(
  businessType: BusinessType,
  categorySlug: string,
): Promise<Product[]> {
  return (await getAllProducts({ businessType })).filter((p) =>
    p.categorySlugs.includes(categorySlug),
  );
}

/** Brands belong to the Beauty storefront. */
export async function getProductsByBrand(brandSlug: string): Promise<Product[]> {
  return (await getAllProducts({ businessType: "BEAUTY" })).filter(
    (p) => p.brandSlug === brandSlug,
  );
}

export async function getFeaturedProducts(
  businessType?: BusinessType,
  limit = 4,
): Promise<Product[]> {
  return (await getAllProducts({ businessType })).filter((p) => p.featured).slice(0, limit);
}

/** Products from the same storefront, ranked by shared categories, brand and tags. */
export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const score = (p: Product) =>
    p.categorySlugs.filter((c) => product.categorySlugs.includes(c)).length * 3 +
    (product.brandSlug && p.brandSlug === product.brandSlug ? 2 : 0) +
    (p.tags ?? []).filter((t) => product.tags?.includes(t)).length;
  return (await getAllProducts({ businessType: product.businessType }))
    .filter((p) => p.id !== product.id)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || byFeaturedThenNewest(a.p, b.p))
    .slice(0, limit)
    .map(({ p }) => p);
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Full-catalog search across both storefronts. */
export async function searchProducts(query: string): Promise<Product[]> {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const categoryName = new Map(categoryData.map((c) => [`${c.businessType}:${c.slug}`, c.name]));
  const brandName = new Map(brandData.map((b) => [b.slug, b.name]));

  return productData
    .map((p) => {
      const name = normalize(p.name);
      const haystack = normalize(
        [
          p.name,
          p.shortDescription,
          p.brandSlug ? brandName.get(p.brandSlug) : "",
          ...p.categorySlugs.map((c) => categoryName.get(`${p.businessType}:${c}`) ?? c),
          ...(p.tags ?? []),
        ].join(" "),
      );
      if (!terms.every((t) => haystack.includes(t))) return null;
      const score = terms.reduce((s, t) => s + (name.includes(t) ? 2 : 1), 0);
      return { p, score };
    })
    .filter((r): r is { p: Product; score: number } => r !== null)
    .sort((a, b) => b.score - a.score || byFeaturedThenNewest(a.p, b.p))
    .map(({ p }) => p);
}

export async function getCategories(businessType: BusinessType): Promise<Category[]> {
  return categoryData
    .filter((c) => c.businessType === businessType)
    .sort((a, b) => a.order - b.order);
}

export async function getCategory(
  businessType: BusinessType,
  slug: string,
): Promise<Category | null> {
  return categoryData.find((c) => c.businessType === businessType && c.slug === slug) ?? null;
}

export async function getBrands(): Promise<Brand[]> {
  return [...brandData].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getBrand(slug: string): Promise<Brand | null> {
  return brandData.find((b) => b.slug === slug) ?? null;
}
