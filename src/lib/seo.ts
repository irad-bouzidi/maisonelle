import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/urls";

export interface BuildMetadataInput {
  title: string;
  description: string;
  /** Path on the site, e.g. "/beauty". Used for the canonical and OG URL. */
  path: string;
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  noindex?: boolean;
  type?: "website" | "article";
}

/** Page metadata with canonical URL, Open Graph and Twitter tags. */
export function buildMetadata({
  title,
  description,
  path,
  images,
  noindex = false,
  type = "website",
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImages = images?.map((image) => ({ ...image, url: absoluteUrl(image.url) }));
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale.replace("-", "_"),
      type,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImages ? { images: ogImages.map((i) => i.url) } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
