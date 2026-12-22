import type { MetadataRoute } from "next";
import { absoluteUrl, brandPath, categoryPath, productPath } from "@/lib/urls";
import { getAllProducts, getBrands, getCategories } from "@/repositories/productRepository";

// Static pages; /cart, /checkout and /wishlist are deliberately excluded.
const CONTENT_PAGES = ["/about", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, beauty, moments, brands] = await Promise.all([
    getAllProducts(),
    getCategories("BEAUTY"),
    getCategories("MOMENTS"),
    getBrands(),
  ]);
  const latest =
    products
      .map((p) => p.createdAt)
      .sort()
      .at(-1) ?? new Date().toISOString();
  const lastModified = new Date(latest);

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/beauty"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/moments"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...[...beauty, ...moments].map((c) => ({
      url: absoluteUrl(categoryPath(c.businessType, c.slug)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...brands.map((b) => ({
      url: absoluteUrl(brandPath(b.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(productPath(p)),
      lastModified: new Date(p.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteUrl(p.images[0]?.src ?? "/")],
    })),
    ...CONTENT_PAGES.map((path) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
