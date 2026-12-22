import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductListingPage } from "@/components/product/ProductListingPage";
import { CategoryTiles } from "@/components/storefront/CategoryTiles";
import { StorefrontHero } from "@/components/storefront/StorefrontHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toProductSummaries } from "@/lib/productSummary";
import { buildMetadata } from "@/lib/seo";
import { brandPath } from "@/lib/urls";
import {
  getAllProducts,
  getBrands,
  getCategories,
  getFeaturedProducts,
} from "@/repositories/productRepository";

export const metadata = buildMetadata({
  title: "Maisonelle Beauty | Cosmetics & Skincare",
  description:
    "Shop curated cosmetics and skincare at Maisonelle Beauty: serums, cleansers, makeup, haircare, body care and fragrance from trusted brands, delivered to your door.",
  path: "/beauty",
});

export default async function BeautyHomePage() {
  const [categories, brands, featured, all] = await Promise.all([
    getCategories("BEAUTY"),
    getBrands(),
    getFeaturedProducts("BEAUTY", 4).then(toProductSummaries),
    getAllProducts({ businessType: "BEAUTY" }).then(toProductSummaries),
  ]);

  return (
    <>
      <StorefrontHero
        eyebrow="Maisonelle Beauty"
        title="Skincare that feels like a ritual"
        text="Clean textures, trusted brands and formulas chosen for visible results. Everything you need for a calm, radiant routine."
        cta={{ label: "Shop the collection", href: "#catalog" }}
        image={{
          src: "/images/categories/skincare.webp",
          alt: "Maisonelle Beauty skincare collection",
        }}
      />
      <CategoryTiles
        id="beauty-categories"
        eyebrow="Shop by category"
        title="Find your essentials"
        categories={categories}
      />

      <section aria-labelledby="beauty-featured" className="pb-section-sm sm:pb-section">
        <Container size="wide">
          <SectionHeading
            eyebrow="Editor's picks"
            title={<span id="beauty-featured">Featured beauty</span>}
          />
          <ProductGrid products={featured} />
        </Container>
      </section>

      <section aria-labelledby="beauty-brands" className="border-y border-border bg-surface py-12">
        <Container size="wide">
          <h2 id="beauty-brands" className="mb-6 text-center text-eyebrow text-text-muted">
            Our brands
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={brandPath(brand.slug)}
                  className="font-display text-2xl tracking-wide text-text hover:text-primary"
                >
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProductListingPage
        id="catalog"
        headingLevel="h2"
        eyebrow="The full collection"
        title="All beauty products"
        products={all}
        path="/beauty"
      />
    </>
  );
}
