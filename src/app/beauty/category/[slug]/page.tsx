import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListingPage } from "@/components/product/ProductListingPage";
import { siteConfig } from "@/config/site";
import { toProductSummaries } from "@/lib/productSummary";
import { buildMetadata } from "@/lib/seo";
import { categoryPath } from "@/lib/urls";
import {
  getCategories,
  getCategory,
  getProductsByCategory,
} from "@/repositories/productRepository";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCategories("BEAUTY")).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/beauty/category/[slug]">): Promise<Metadata> {
  const category = await getCategory("BEAUTY", (await params).slug);
  if (!category) return {};
  return buildMetadata({
    title: `${category.name} | Maisonelle Beauty`,
    description: category.description,
    path: categoryPath("BEAUTY", category.slug),
    images: category.image
      ? [
          {
            url: category.image.src,
            width: category.image.width,
            height: category.image.height,
            alt: category.image.alt,
          },
        ]
      : undefined,
  });
}

export default async function BeautyCategoryPage({ params }: PageProps<"/beauty/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategory("BEAUTY", slug);
  if (!category) notFound();
  const products = await toProductSummaries(await getProductsByCategory("BEAUTY", slug));

  return (
    <ProductListingPage
      eyebrow={siteConfig.storefronts.BEAUTY.name}
      title={category.name}
      description={category.description}
      products={products}
      path={categoryPath("BEAUTY", slug)}
      breadcrumbs={[
        { label: siteConfig.storefronts.BEAUTY.name, href: "/beauty" },
        { label: category.name, href: categoryPath("BEAUTY", slug) },
      ]}
    />
  );
}
