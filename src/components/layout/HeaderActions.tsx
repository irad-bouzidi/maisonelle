"use client";

import { Heart, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { headerActions } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/useHydrated";
import { useCartCount, useWishlistCount } from "@/store/counts";
import { useUiStore } from "@/store/uiStore";
import { CountBadge } from "./CountBadge";

const iconButton =
  "relative inline-flex size-10 items-center justify-center rounded-full text-text transition-colors hover:bg-surface";

function countLabel(label: string, count: number, hydrated: boolean) {
  if (!hydrated || count === 0) return label;
  return `${label} (${count} ${count === 1 ? "item" : "items"})`;
}

export function HeaderActions() {
  const openSearch = useUiStore((s) => s.openSearch);
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const hydrated = useHydrated();

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <button
        type="button"
        onClick={openSearch}
        className={iconButton}
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K /"
      >
        <Search className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <Link
        href={headerActions.wishlist.href}
        className={cn(iconButton, "hidden sm:inline-flex")}
        aria-label={countLabel(headerActions.wishlist.label, wishlistCount, hydrated)}
      >
        <Heart className="size-5" strokeWidth={1.5} aria-hidden="true" />
        <CountBadge count={wishlistCount} />
      </Link>
      <Link
        href={headerActions.cart.href}
        className={iconButton}
        aria-label={countLabel(headerActions.cart.label, cartCount, hydrated)}
      >
        <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden="true" />
        <CountBadge count={cartCount} />
      </Link>
    </div>
  );
}
