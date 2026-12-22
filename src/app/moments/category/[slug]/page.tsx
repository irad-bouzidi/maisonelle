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
  return (await getCategories("MOMENTS")).map((c) => ({ slug: c.slug }));
}

/** "Engagement Gifts", but "Custom Creations" stays as is. */
function occasionTitle(name: string) {
  return /creations|gifts/i.test(name) ? name : `${name} Gifts`;
}

export async function generateMetadata({
  params,
}: PageProps<"/moments/category/[slug]">): Promise<Metadata> {
  const category = await getCategory("MOMENTS", (await params).slug);
  if (!category) return {};
  return buildMetadata({
    title: `${occasionTitle(category.name)} | Maisonelle Moments`,
    description: category.description,
    path: categoryPath("MOMENTS", category.slug),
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

export default async function MomentsCategoryPage({
  params,
}: PageProps<"/moments/category/[slug]">) {
  const { slug } = await params;
  const category = await getCategory("MOMENTS", slug);
  if (!category) notFound();
  const products = await toProductSummaries(await getProductsByCategory("MOMENTS", slug));

  return (
    <ProductListingPage
      eyebrow={siteConfig.storefronts.MOMENTS.name}
      title={occasionTitle(category.name)}
      description={category.description}
      products={products}
      path={categoryPath("MOMENTS", slug)}
      emptyState="New creations for this occasion are on their way. Contact us for a custom piece."
      breadcrumbs={[
        { label: siteConfig.storefronts.MOMENTS.name, href: "/moments" },
        { label: category.name, href: categoryPath("MOMENTS", slug) },
      ]}
    />
  );
}
