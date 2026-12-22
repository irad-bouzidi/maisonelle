import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = "Maisonelle Beauty — Cosmetics & Skincare";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    theme: "beauty",
    eyebrow: "Maisonelle Beauty",
    title: "Cosmetics & Skincare",
    subtitle: "Trusted brands and clean textures for your daily rituals.",
  });
}
