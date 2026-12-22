import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { productJsonLd } from "@/lib/structuredData";
import { siteConfig } from "@/config/site";
import { categoryPath, productPath, storefrontPath } from "@/lib/urls";
import { getBrand, getCategory, getProductBySlug } from "@/repositories/productRepository";
import type { BusinessType } from "@/types/product";
import { Breadcrumbs } from "./Breadcrumbs";
import { ProductDetails } from "./ProductDetails";
import { ProductGallery } from "./ProductGallery";
import { ProductInfo } from "./ProductInfo";
import { ProductPurchasePanel } from "./ProductPurchasePanel";
import { RelatedProducts } from "./RelatedProducts";

/**
 * The single product detail template. `/beauty/products/[slug]` and
 * `/moments/products/[slug]` differ only in the businessType they pass.
 * A slug from the other storefront is a 404.
 */
export async function ProductDetailPage({
  businessType,
  slug,
}: {
  businessType: BusinessType;
  slug: string;
}) {
  const product = await getProductBySlug(businessType, slug);
  if (!product) notFound();

  const [category, brand] = await Promise.all([
    getCategory(businessType, product.categorySlugs[0]),
    product.brandSlug ? getBrand(product.brandSlug) : Promise.resolve(null),
  ]);

  return (
    <>
      <Container className="pt-6 sm:pt-8">
        <Breadcrumbs
          items={[
            {
              label: siteConfig.storefronts[businessType].name,
              href: storefrontPath(businessType),
            },
            ...(category
              ? [{ label: category.name, href: categoryPath(businessType, category.slug) }]
              : []),
            { label: product.name, href: productPath(product) },
          ]}
        />
      </Container>
      <Container className="grid gap-10 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-12">
        <ProductGallery images={product.images} name={product.name} />
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <ProductInfo product={product} brand={brand} />
          <ProductPurchasePanel product={product} />
          <ProductDetails product={product} />
        </div>
      </Container>
      <JsonLd data={productJsonLd(product, brand)} />
      <Container>
        <RelatedProducts product={product} />
      </Container>
    </>
  );
}
