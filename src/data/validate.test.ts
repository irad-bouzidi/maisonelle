import { describe, expect, it } from "vitest";
import { brands } from "./brands";
import { categories } from "./categories";
import { products } from "./products";
import { assertValidCatalog, findCatalogErrors } from "./validate";

describe("seed catalog", () => {
  it("is valid", () => {
    expect(findCatalogErrors(products, categories, brands)).toEqual([]);
  });

  it("has at least 8 products per storefront and customizable Moments products", () => {
    const beauty = products.filter((p) => p.businessType === "BEAUTY");
    const moments = products.filter((p) => p.businessType === "MOMENTS");
    expect(beauty.length).toBeGreaterThanOrEqual(8);
    expect(moments.length).toBeGreaterThanOrEqual(8);
    expect(moments.filter((p) => p.customization?.length).length).toBeGreaterThanOrEqual(2);
    expect(beauty.some((p) => p.featured) && moments.some((p) => p.featured)).toBe(true);
  });

  it("reports a duplicate slug clearly", () => {
    const dup = [...products, { ...products[0], id: "dup" }];
    expect(() => assertValidCatalog(dup, categories, brands)).toThrow(/Duplicate product slug/);
  });

  it("rejects cross-storefront categories and unknown brands", () => {
    const bad = [
      { ...products[0], id: "x1", slug: "x1", categorySlugs: ["engagement"] },
      { ...products[0], id: "x2", slug: "x2", brandSlug: "nope" },
    ];
    const errors = findCatalogErrors(bad, categories, brands);
    expect(errors.join("\n")).toMatch(/uses MOMENTS category "engagement"/);
    expect(errors.join("\n")).toMatch(/unknown brand "nope"/);
  });
});
