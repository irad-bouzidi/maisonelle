import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListingPage } from "@/components/product/ProductListingPage";
import { siteConfig } from "@/config/site";
import { toProductSummaries } from "@/lib/productSummary";
import { buildMetadata } from "@/lib/seo";
import { brandPath } from "@/lib/urls";
import { getBrand, getBrands, getProductsByBrand } from "@/repositories/productRepository";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getBrands()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/beauty/brands/[slug]">): Promise<Metadata> {
  const brand = await getBrand((await params).slug);
  if (!brand) return {};
  return buildMetadata({
    title: `${brand.name} | Maisonelle Beauty`,
    description: `Shop ${brand.name} at Maisonelle Beauty. ${brand.description}`,
    path: brandPath(brand.slug),
  });
}

export default async function BeautyBrandPage({ params }: PageProps<"/beauty/brands/[slug]">) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) notFound();
  const products = await toProductSummaries(await getProductsByBrand(slug));

  return (
    <ProductListingPage
      title={brand.name}
      products={products}
      path={brandPath(slug)}
      description={brand.description}
      breadcrumbs={[
        { label: siteConfig.storefronts.BEAUTY.name, href: "/beauty" },
        { label: brand.name, href: brandPath(slug) },
      ]}
      header={
        <div className="mb-8 flex flex-col items-start gap-5 rounded-card border border-border bg-surface p-8 sm:flex-row sm:items-center">
          <span
            aria-hidden="true"
            className="flex size-20 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-bg font-display text-3xl text-primary"
          >
            {brand.name.charAt(0)}
          </span>
          <div>
            <p className="mb-2 text-eyebrow text-primary">Brand</p>
            <h1 className="text-h1">{brand.name}</h1>
            <p className="mt-2 max-w-2xl text-text-muted">{brand.description}</p>
          </div>
        </div>
      }
    />
  );
}
