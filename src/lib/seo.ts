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

/** The generated Open Graph card for the section a path belongs to. */
function defaultOgImage(path: string) {
  const section = ["/beauty", "/moments"].find((p) => path === p || path.startsWith(`${p}/`));
  return {
    url: `${section ?? ""}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: siteConfig.name,
  };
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
  // A page-level openGraph object replaces inherited file-based images, so
  // fall back to the section's generated card explicitly.
  const ogImages = (images ?? [defaultOgImage(path)]).map((image) => ({
    ...image,
    url: absoluteUrl(image.url),
  }));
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
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
