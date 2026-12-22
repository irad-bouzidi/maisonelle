import { SectionHeading } from "@/components/ui/SectionHeading";
import { toProductSummaries } from "@/lib/productSummary";
import { getRelatedProducts } from "@/repositories/productRepository";
import type { Product } from "@/types/product";
import { ProductGrid } from "./ProductGrid";

/** Related products from the same storefront. */
export async function RelatedProducts({
  product,
  limit = 4,
}: {
  product: Product;
  limit?: number;
}) {
  const related = await toProductSummaries(await getRelatedProducts(product, limit));
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="py-section-sm sm:py-section">
      <SectionHeading
        title={
          <span id="related-heading">
            {product.businessType === "MOMENTS" ? "You may also love" : "You may also like"}
          </span>
        }
      />
      <ProductGrid products={related} />
    </section>
  );
}
