import type { Metadata } from "next";
import { ProductDetailPage } from "@/components/product/ProductDetailPage";
import { productMetadata } from "@/lib/productMetadata";
import { getAllProducts } from "@/repositories/productRepository";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllProducts({ businessType: "BEAUTY" })).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/beauty/products/[slug]">): Promise<Metadata> {
  return productMetadata("BEAUTY", (await params).slug);
}

export default async function BeautyProductPage({ params }: PageProps<"/beauty/products/[slug]">) {
  return <ProductDetailPage businessType="BEAUTY" slug={(await params).slug} />;
}
