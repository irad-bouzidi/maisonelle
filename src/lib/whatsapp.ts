import { siteConfig } from "@/config/site";

/** wa.me link to the business number, optionally with a prefilled message. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
