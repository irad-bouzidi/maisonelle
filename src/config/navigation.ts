import { siteConfig } from "@/config/site";

export interface NavItem {
  label: string;
  href: string;
  /** Highlight this item for any nested path (e.g. /beauty/**). */
  matchNested?: boolean;
}

/** Main navigation, in order. Search / Wishlist / Cart are header actions. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Beauty", href: siteConfig.storefronts.BEAUTY.basePath, matchNested: true },
  { label: "Moments", href: siteConfig.storefronts.MOMENTS.basePath, matchNested: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const headerActions = {
  wishlist: { label: "Wishlist", href: "/wishlist" },
  cart: { label: "Cart", href: "/cart" },
} as const;

export interface FooterGroup {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const footerNav: FooterGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "Maisonelle Beauty", href: siteConfig.storefronts.BEAUTY.basePath },
      { label: "Maisonelle Moments", href: siteConfig.storefronts.MOMENTS.basePath },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
  {
    title: "Maisonelle",
    links: [{ label: "Our story", href: "/about" }],
  },
];

export function isActivePath(pathname: string, item: NavItem): boolean {
  if (item.href === "/") return pathname === "/";
  if (item.matchNested) return pathname === item.href || pathname.startsWith(`${item.href}/`);
  return pathname === item.href;
}
