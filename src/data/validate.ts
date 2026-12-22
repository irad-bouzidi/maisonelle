import type { Brand, Category, Product } from "@/types/product";

/**
 * Checks seed-data integrity. Returns a list of human-readable problems
 * (empty when the catalog is valid).
 */
export function findCatalogErrors(
  products: Product[],
  categories: Category[],
  brands: Brand[],
): string[] {
  const errors: string[] = [];
  const brandSlugs = new Set(brands.map((b) => b.slug));
  const categoryKeys = new Set(categories.map((c) => `${c.businessType}:${c.slug}`));

  const seen = (items: string[], label: string) => {
    const set = new Set<string>();
    for (const key of items) {
      if (set.has(key)) errors.push(`Duplicate ${label} "${key}"`);
      set.add(key);
    }
  };
  seen(
    products.map((p) => p.id),
    "product id",
  );
  seen(
    products.map((p) => `${p.businessType}:${p.slug}`),
    "product slug",
  );
  seen(
    categories.map((c) => `${c.businessType}:${c.slug}`),
    "category slug",
  );
  seen(
    brands.map((b) => b.slug),
    "brand slug",
  );

  for (const p of products) {
    const where = `Product "${p.slug}" (${p.businessType})`;
    if (p.categorySlugs.length === 0) errors.push(`${where} has no category`);
    for (const slug of p.categorySlugs) {
      if (!categoryKeys.has(`${p.businessType}:${slug}`)) {
        const other = p.businessType === "BEAUTY" ? "MOMENTS" : "BEAUTY";
        errors.push(
          categoryKeys.has(`${other}:${slug}`)
            ? `${where} uses ${other} category "${slug}"`
            : `${where} uses unknown category "${slug}"`,
        );
      }
    }
    if (p.brandSlug) {
      if (p.businessType !== "BEAUTY") errors.push(`${where} has a brand but is not BEAUTY`);
      if (!brandSlugs.has(p.brandSlug)) errors.push(`${where} uses unknown brand "${p.brandSlug}"`);
    }
    if (p.images.length === 0) errors.push(`${where} has no images`);
    if (p.price < 0) errors.push(`${where} has a negative price`);
    const fieldIds = new Set<string>();
    for (const field of p.customization ?? []) {
      if (fieldIds.has(field.id)) errors.push(`${where} has duplicate customization "${field.id}"`);
      fieldIds.add(field.id);
      if ((field.type === "select" || field.type === "color") && !field.options?.length) {
        errors.push(`${where} customization "${field.id}" needs options`);
      }
    }
  }
  return errors;
}

export function assertValidCatalog(products: Product[], categories: Category[], brands: Brand[]) {
  const errors = findCatalogErrors(products, categories, brands);
  if (errors.length) {
    throw new Error(`Invalid product catalog seed data:\n  - ${errors.join("\n  - ")}`);
  }
}
