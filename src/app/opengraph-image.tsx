import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = "Maisonelle — Beauty, Gifts & Special Moments";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    theme: "maisonelle",
    eyebrow: "Beauty · Gifts · Special Moments",
    title: "One house, two worlds",
    subtitle: "Curated beauty and personalized, handmade gifts.",
  });
}
