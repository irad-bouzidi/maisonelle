import { env } from "@/config/env";

export const siteConfig = {
  name: "Maisonelle",
  tagline: "Beauty, Gifts & Special Moments",
  description:
    "Maisonelle brings together curated cosmetics and skincare with personalized, handmade gifts for life's special moments.",
  url: env.NEXT_PUBLIC_SITE_URL,
  isProduction: env.NEXT_PUBLIC_DEPLOY_CONTEXT === "production",
  whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  currency: env.NEXT_PUBLIC_CURRENCY,
  locale: env.NEXT_PUBLIC_LOCALE,
  storefronts: {
    BEAUTY: { name: "Maisonelle Beauty", basePath: "/beauty" },
    MOMENTS: { name: "Maisonelle Moments", basePath: "/moments" },
  },
  // Placeholder contact details: replace with the business's real information.
  contact: {
    email: "hello@maisonelle.example",
    phone: "+216 00 000 000",
    instagram: "https://www.instagram.com/maisonelle",
    address: "Tunis, Tunisia",
    hours: "Monday – Saturday, 9:00 – 19:00",
  },
} as const;

export type SiteConfig = typeof siteConfig;
