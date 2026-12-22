import type {
  CatalogIndex,
  CatalogIndexBrand,
  CatalogIndexCategory,
  ProductSummary,
} from "@/types/catalog";

export const MIN_QUERY_LENGTH = 2;

export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function tokens(query: string): string[] {
  return normalizeText(query).split(/\s+/).filter(Boolean);
}

/** Score a text against all terms: 0 when a term is missing. */
function scoreFields(terms: string[], fields: { text: string; weight: number }[]): number {
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const field of fields) {
      const text = normalizeText(field.text);
      const idx = text.indexOf(term);
      if (idx === -1) continue;
      const wordStart = idx === 0 || /\W/.test(text[idx - 1]);
      best = Math.max(best, field.weight * (wordStart ? 1.5 : 1));
    }
    if (best === 0) return 0;
    total += best;
  }
  return total;
}

export interface SearchResults {
  beauty: ProductSummary[];
  moments: ProductSummary[];
  categories: CatalogIndexCategory[];
  brands: CatalogIndexBrand[];
  total: number;
}

export function searchCatalog(index: CatalogIndex, query: string, limit = 6): SearchResults {
  const terms = tokens(query);
  const empty = { beauty: [], moments: [], categories: [], brands: [], total: 0 };
  if (normalizeText(query).length < MIN_QUERY_LENGTH || terms.length === 0) return empty;

  const products = index.products
    .map((p) => ({
      p,
      score: scoreFields(terms, [
        { text: p.name, weight: 5 },
        { text: p.brand ?? "", weight: 4 },
        { text: p.categories.join(" "), weight: 3 },
        { text: p.tags.join(" "), weight: 2 },
        { text: p.shortDescription, weight: 1 },
      ]),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || Number(b.p.featured) - Number(a.p.featured))
    .map((r) => r.p);

  const categories = index.categories.filter(
    (c) => scoreFields(terms, [{ text: c.name, weight: 1 }]) > 0,
  );
  const brands = index.brands.filter((b) => scoreFields(terms, [{ text: b.name, weight: 1 }]) > 0);
  const beauty = products.filter((p) => p.businessType === "BEAUTY").slice(0, limit);
  const moments = products.filter((p) => p.businessType === "MOMENTS").slice(0, limit);

  return {
    beauty,
    moments,
    categories: categories.slice(0, 6),
    brands: brands.slice(0, 4),
    total: beauty.length + moments.length + categories.length + brands.length,
  };
}
