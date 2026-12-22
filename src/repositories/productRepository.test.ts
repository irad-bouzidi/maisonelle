import { describe, expect, it } from "vitest";
import * as repo from "./productRepository";

describe("productRepository", () => {
  it("filters by businessType only", async () => {
    const beauty = await repo.getAllProducts({ businessType: "BEAUTY" });
    expect(beauty.every((p) => p.businessType === "BEAUTY")).toBe(true);
    const all = await repo.getAllProducts();
    expect(all.length).toBeGreaterThan(beauty.length);
  });

  it("scopes slugs to the storefront", async () => {
    expect(await repo.getProductBySlug("BEAUTY", "engagement-keepsake-box")).toBeNull();
    expect(await repo.getProductBySlug("MOMENTS", "engagement-keepsake-box")).not.toBeNull();
  });

  it("searches across both storefronts", async () => {
    const byBrand = await repo.searchProducts("nour botanica");
    expect(byBrand.length).toBeGreaterThan(0);
    expect(byBrand.every((p) => p.businessType === "BEAUTY")).toBe(true);
    const engagement = await repo.searchProducts("engagement");
    expect(engagement.some((p) => p.businessType === "MOMENTS")).toBe(true);
  });

  it("returns related products from the same storefront", async () => {
    const product = (await repo.getProductBySlug("MOMENTS", "engagement-keepsake-box"))!;
    const related = await repo.getRelatedProducts(product, 3);
    expect(related).toHaveLength(3);
    expect(related.every((p) => p.businessType === "MOMENTS" && p.id !== product.id)).toBe(true);
  });
});
