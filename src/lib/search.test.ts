import { beforeAll, describe, expect, it } from "vitest";
import { buildCatalogIndex } from "./catalogIndex";
import { searchCatalog } from "./search";
import type { CatalogIndex } from "@/types/catalog";

let index: CatalogIndex;
beforeAll(async () => {
  index = await buildCatalogIndex();
});

describe("searchCatalog", () => {
  it("needs at least 2 characters", () => {
    expect(searchCatalog(index, "a").total).toBe(0);
  });

  it("finds Beauty products by brand name", () => {
    const r = searchCatalog(index, "Lumière");
    expect(r.beauty.length).toBeGreaterThan(0);
    expect(r.moments).toHaveLength(0);
    expect(r.brands.map((b) => b.slug)).toContain("lumiere-de-carthage");
  });

  it("finds the engagement occasion and Moments products", () => {
    const r = searchCatalog(index, "engagement");
    expect(r.categories.some((c) => c.slug === "engagement" && c.businessType === "MOMENTS")).toBe(
      true,
    );
    expect(r.moments[0]?.slug).toBe("engagement-keepsake-box");
  });

  it("is accent and case insensitive and requires every term", () => {
    expect(searchCatalog(index, "ROSEE serum").beauty[0]?.slug).toBe("hydrating-rose-serum");
    expect(searchCatalog(index, "serum wedding").total).toBe(0);
  });
});
