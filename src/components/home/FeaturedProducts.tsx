import { ProductGrid } from "@/components/product/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { toProductSummaries } from "@/lib/productSummary";
import { storefrontPath } from "@/lib/urls";
import { getFeaturedProducts } from "@/repositories/productRepository";
import type { BusinessType } from "@/types/product";

const copy: Record<BusinessType, { eyebrow: string; title: string }> = {
  BEAUTY: { eyebrow: "Featured from Beauty", title: "Our skincare & beauty favourites" },
  MOMENTS: { eyebrow: "Featured from Moments", title: "Handmade, personalized, unforgettable" },
};

/** Featured products from one storefront, rendered in that storefront's theme. */
export async function FeaturedProducts({ businessType }: { businessType: BusinessType }) {
  const products = await toProductSummaries(await getFeaturedProducts(businessType, 4));
  const theme = businessType === "BEAUTY" ? "beauty" : "moments";
  const id = `featured-${theme}`;
  return (
    <section data-theme={theme} aria-labelledby={id} className="py-section-sm sm:py-section">
      <Container size="wide">
        <SectionHeading
          eyebrow={copy[businessType].eyebrow}
          title={<span id={id}>{copy[businessType].title}</span>}
          action={
            <ButtonLink href={storefrontPath(businessType)} variant="secondary" size="sm">
              View all<span className="sr-only"> {siteConfig.storefronts[businessType].name}</span>
            </ButtonLink>
          }
        />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
