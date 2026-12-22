import { siteConfig } from "@/config/site";
import type { BusinessType } from "@/types/product";

/**
 * The only way to build URLs in the app. Never write a domain literally.
 */

/** Absolute URL on the configured site domain. `path` must start with "/". */
export function absoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // No trailing slashes anywhere (trailingSlash: false), including the homepage.
  return normalized === "/" ? siteConfig.url : `${siteConfig.url}${normalized.replace(/\/+$/, "")}`;
}

export function storefrontPath(businessType: BusinessType): string {
  return siteConfig.storefronts[businessType].basePath;
}

export function productPath(product: { businessType: BusinessType; slug: string }): string {
  return `${storefrontPath(product.businessType)}/products/${product.slug}`;
}

export function categoryPath(businessType: BusinessType, slug: string): string {
  return `${storefrontPath(businessType)}/category/${slug}`;
}

/** Brands only exist in the Beauty storefront. */
export function brandPath(slug: string): string {
  return `${storefrontPath("BEAUTY")}/brands/${slug}`;
}
