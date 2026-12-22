import "server-only";
import { getAllProducts, getBrands, getCategories } from "@/repositories/productRepository";
import type { CatalogIndex } from "@/types/catalog";
import { getNameLookups, toProductSummary } from "./productSummary";

/** Builds the static client-side catalog index from the product repository. */
export async function buildCatalogIndex(): Promise<CatalogIndex> {
  const [products, beauty, moments, brands, lookups] = await Promise.all([
    getAllProducts(),
    getCategories("BEAUTY"),
    getCategories("MOMENTS"),
    getBrands(),
    getNameLookups(),
  ]);
  return {
    products: products.map((p) => toProductSummary(p, lookups)),
    categories: [...beauty, ...moments].map(({ slug, businessType, name }) => ({
      slug,
      businessType,
      name,
    })),
    brands: brands.map(({ slug, name }) => ({ slug, name })),
  };
}
