import "server-only";
import { getAllProducts, getBrands, getCategories } from "@/repositories/productRepository";
import type { CatalogIndex } from "@/types/catalog";
import { requiresCustomization } from "@/types/product";

/** Builds the static client-side catalog index from the product repository. */
export async function buildCatalogIndex(): Promise<CatalogIndex> {
  const [products, beautyCategories, momentsCategories, brands] = await Promise.all([
    getAllProducts(),
    getCategories("BEAUTY"),
    getCategories("MOMENTS"),
    getBrands(),
  ]);
  const categories = [...beautyCategories, ...momentsCategories];
  const categoryName = new Map(categories.map((c) => [`${c.businessType}:${c.slug}`, c.name]));
  const brandName = new Map(brands.map((b) => [b.slug, b.name]));

  return {
    products: products.map((p) => ({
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
    })),
    categories: categories.map(({ slug, businessType, name }) => ({ slug, businessType, name })),
    brands: brands.map(({ slug, name }) => ({ slug, name })),
  };
}
