/**
 * Generates soft, on-brand placeholder images (WebP) for every product and
 * category in the seed data. Replace the files in public/images with real
 * photography when it is available.
 *
 *   npm run images:placeholders
 */
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";
import type { BusinessType } from "../src/types/product";

const PALETTES: Record<BusinessType, [string, string, string][]> = {
  BEAUTY: [
    ["#FAF7F2", "#EBDCCD", "#8F5659"],
    ["#F4ECE3", "#E5CFC6", "#8F5659"],
    ["#F7F1EA", "#DCC8B6", "#6B4A44"],
  ],
  MOMENTS: [
    ["#FBF6F3", "#F0D5D3", "#984C53"],
    ["#FAF1EC", "#EBD9B8", "#73592A"],
    ["#FCF4F1", "#E9C9C9", "#984C53"],
  ],
};

function escapeXml(text: string): string {
  return text.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function wrap(text: string, max = 18): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > max) {
      if (line) lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

function svg(
  w: number,
  h: number,
  title: string,
  label: string,
  palette: [string, string, string],
  variant: number,
) {
  const [bg, soft, ink] = palette;
  const lines = wrap(title);
  const fontSize = Math.round(w / 13);
  const startY = h * 0.72 - ((lines.length - 1) * fontSize * 1.15) / 2;
  const shape =
    variant % 2 === 0
      ? `<rect x="${w * 0.36}" y="${h * 0.18}" width="${w * 0.28}" height="${h * 0.38}" rx="${w * 0.04}" fill="${soft}" />
         <rect x="${w * 0.43}" y="${h * 0.12}" width="${w * 0.14}" height="${h * 0.07}" rx="${w * 0.015}" fill="${ink}" opacity="0.75"/>`
      : `<circle cx="${w / 2}" cy="${h * 0.36}" r="${w * 0.2}" fill="${soft}" />
         <circle cx="${w / 2}" cy="${h * 0.36}" r="${w * 0.12}" fill="none" stroke="${ink}" stroke-width="2" opacity="0.6"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="g" cx="50%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${bg}"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="${bg}"/>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <ellipse cx="${w / 2}" cy="${h * 0.58}" rx="${w * 0.3}" ry="${h * 0.025}" fill="${ink}" opacity="0.08"/>
  ${shape}
  <text x="50%" y="${h * 0.08 + fontSize * 0.4}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(fontSize * 0.42)}" letter-spacing="6" fill="${ink}" opacity="0.7">${escapeXml(label.toUpperCase())}</text>
  ${lines
    .map(
      (l, i) =>
        `<text x="50%" y="${startY + i * fontSize * 1.15}" text-anchor="middle" font-family="Georgia, serif" font-size="${fontSize}" fill="${ink}">${escapeXml(l)}</text>`,
    )
    .join("\n  ")}
</svg>`;
}

async function write(path: string, markup: string) {
  const out = join(process.cwd(), "public", path);
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(markup)).webp({ quality: 78 }).toFile(out);
}

async function main() {
  let count = 0;
  for (const [i, p] of products.entries()) {
    const label = p.businessType === "BEAUTY" ? "Maisonelle Beauty" : "Maisonelle Moments";
    for (const [j, image] of p.images.entries()) {
      const palette = PALETTES[p.businessType][(i + j) % 3];
      await write(image.src, svg(image.width, image.height, p.name, label, palette, i + j));
      count++;
    }
  }
  for (const [i, c] of categories.entries()) {
    if (!c.image) continue;
    const label = c.businessType === "BEAUTY" ? "Maisonelle Beauty" : "Maisonelle Moments";
    await write(
      c.image.src,
      svg(c.image.width, c.image.height, c.name, label, PALETTES[c.businessType][i % 3], i),
    );
    count++;
  }
  console.log(`Generated ${count} placeholder images.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
