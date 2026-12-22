import { siteConfig } from "@/config/site";
import { cartSubtotal, itemsByBusinessType, lineTotal } from "@/lib/cart";
import type { CustomerDetails } from "@/lib/checkout";
import { formatDateValue } from "@/lib/customization";
import { formatPrice } from "@/lib/format";
import { absoluteUrl, productPath } from "@/lib/urls";
import type { CartItem } from "@/types/cart";
import { BUSINESS_TYPES, type BusinessType } from "@/types/product";

/** Practical upper bound for a wa.me URL (encoded) across apps and browsers. */
export const MAX_WHATSAPP_URL_LENGTH = 4000;

/** wa.me link to the business number, optionally with a prefilled message. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Short order reference for tracking, e.g. MSN-20261222-4821. */
export function generateOrderReference(date = new Date(), random = Math.random): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const n = String(Math.floor(random() * 10000)).padStart(4, "0");
  return `MSN-${y}${m}${d}-${n}`;
}

const SECTION_ICON: Record<BusinessType, string> = { BEAUTY: "✨", MOMENTS: "💝" };

type LinkMode = "absolute" | "path" | "none";

interface BuildOptions {
  reference: string;
  links?: LinkMode;
  /** Truncate customization values and notes to this many characters. */
  maxTextLength?: number;
}

function clip(text: string, max?: number): string {
  if (!max || text.length <= max) return text;
  return `${text.slice(0, Math.max(1, max - 1)).trimEnd()}…`;
}

function renderMessage(items: CartItem[], customer: CustomerDetails, opts: BuildOptions): string {
  const { reference, links = "absolute", maxTextLength } = opts;
  const lines: string[] = [];
  lines.push(`🛍️ New ${siteConfig.name} Order — #${reference}`, "");

  lines.push("👤 Customer");
  lines.push(`Name: ${customer.fullName}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`City: ${customer.city} | Address: ${customer.address}`);
  if (customer.preferredDate)
    lines.push(`Preferred date: ${formatDateValue(customer.preferredDate)}`);

  const grouped = itemsByBusinessType(items);
  let n = 0;
  for (const bt of BUSINESS_TYPES) {
    if (grouped[bt].length === 0) continue;
    lines.push("", `${SECTION_ICON[bt]} ${siteConfig.storefronts[bt].name}`);
    for (const item of grouped[bt]) {
      n += 1;
      lines.push(`${n}) ${item.name} ×${item.quantity} — ${formatPrice(lineTotal(item))}`);
      for (const c of item.customization) {
        lines.push(`   • ${c.label}: ${clip(c.value, maxTextLength)}`);
      }
      if (item.note) lines.push(`   📝 ${clip(item.note, maxTextLength)}`);
      if (links === "absolute") lines.push(`   ${absoluteUrl(productPath(item))}`);
      if (links === "path") lines.push(`   ${productPath(item)}`);
    }
  }

  lines.push("", `Subtotal: ${formatPrice(cartSubtotal(items))}`, "Delivery: to be confirmed");
  if (customer.note) lines.push("", `📝 Note: ${clip(customer.note, maxTextLength)}`);
  return lines.join("\n");
}

/**
 * Builds the single WhatsApp order message for a mixed Beauty + Moments cart.
 * If the resulting URL would be too long, product links are shortened first,
 * then removed, then long texts are truncated.
 */
export function buildOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  options: { reference: string; maxUrlLength?: number },
): string {
  const max = options.maxUrlLength ?? MAX_WHATSAPP_URL_LENGTH;
  const attempts: Omit<BuildOptions, "reference">[] = [
    { links: "absolute" },
    { links: "path" },
    { links: "none" },
    { links: "none", maxTextLength: 80 },
    { links: "none", maxTextLength: 30 },
  ];
  let message = "";
  for (const attempt of attempts) {
    message = renderMessage(items, customer, { reference: options.reference, ...attempt });
    if (buildWhatsAppUrl(message).length <= max) return message;
  }
  return message;
}
