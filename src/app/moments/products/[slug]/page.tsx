import type { Metadata } from "next";
import { ProductDetailPage } from "@/components/product/ProductDetailPage";
import { productMetadata } from "@/lib/productMetadata";
import { getAllProducts } from "@/repositories/productRepository";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllProducts({ businessType: "MOMENTS" })).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/moments/products/[slug]">): Promise<Metadata> {
  return productMetadata("MOMENTS", (await params).slug);
}

export default async function MomentsProductPage({
  params,
}: PageProps<"/moments/products/[slug]">) {
  return <ProductDetailPage businessType="MOMENTS" slug={(await params).slug} />;
}
