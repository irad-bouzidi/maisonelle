import "server-only";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { productPath } from "@/lib/urls";
import { getProductBySlug } from "@/repositories/productRepository";
import type { BusinessType } from "@/types/product";

/** Shared generateMetadata for both product routes. */
export async function productMetadata(businessType: BusinessType, slug: string): Promise<Metadata> {
  const product = await getProductBySlug(businessType, slug);
  if (!product) return {};
  const image = product.images[0];
  return buildMetadata({
    title: product.seo?.title ?? `${product.name} | ${siteConfig.storefronts[businessType].name}`,
    description: product.seo?.description ?? product.shortDescription,
    path: productPath(product),
    images: image
      ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
      : undefined,
  });
}
