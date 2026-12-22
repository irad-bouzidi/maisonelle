import { ogSize, renderOgImage } from "@/lib/ogImage";

export const alt = "Maisonelle Moments — Personalized Gifts & Handmade Creations";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    theme: "moments",
    eyebrow: "Maisonelle Moments",
    title: "Personalized Gifts & Handmade Creations",
    subtitle: "Made by hand, made for your moments.",
  });
}
