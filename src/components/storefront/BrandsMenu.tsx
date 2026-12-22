"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { brandPath } from "@/lib/urls";

/** "Brands" dropdown for the Beauty secondary nav. Works without JS (<details>). */
export function BrandsMenu({ brands }: { brands: { slug: string; name: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const active = pathname.startsWith(brandPath(""));

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={ref} className="relative shrink-0">
      <summary
        className={cn(
          "inline-flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-control border px-4 text-sm transition-colors [&::-webkit-details-marker]:hidden",
          active
            ? "border-primary bg-primary text-primary-contrast"
            : "border-border hover:border-primary hover:text-primary",
        )}
      >
        Brands <ChevronDown className="size-3.5" aria-hidden="true" />
      </summary>
      <ul className="absolute right-0 z-30 mt-2 w-56 rounded-card border border-border bg-bg p-2 shadow-card">
        {brands.map((brand) => {
          const href = brandPath(brand.slug);
          return (
            <li key={brand.slug}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="block rounded-control px-3 py-2 text-sm hover:bg-surface aria-[current=page]:text-primary"
              >
                {brand.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
