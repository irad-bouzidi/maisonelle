"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { categoryPath, storefrontPath } from "@/lib/urls";
import type { BusinessType } from "@/types/product";

export interface CategoryNavItem {
  label: string;
  href: string;
}

/**
 * Horizontal, scrollable category links shared by both storefront secondary
 * navs. Pass `extra` for additional entries (e.g. Beauty brands).
 */
export function CategoryNav({
  businessType,
  categories,
  extra = [],
  label,
  allLabel = "All",
  className,
}: {
  businessType: BusinessType;
  categories: { slug: string; name: string }[];
  extra?: CategoryNavItem[];
  label: string;
  allLabel?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const base = storefrontPath(businessType);
  const items: CategoryNavItem[] = [
    { label: allLabel, href: base },
    ...categories.map((c) => ({ label: c.name, href: categoryPath(businessType, c.slug) })),
    ...extra,
  ];

  return (
    <nav aria-label={label} className={className}>
      <ul className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const active =
            item.href === base
              ? pathname === base
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-control border px-4 text-sm whitespace-nowrap transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-contrast"
                    : "border-border text-text hover:border-primary hover:text-primary",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
