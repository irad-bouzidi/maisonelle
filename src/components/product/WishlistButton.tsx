"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { useStoresHydrated } from "@/store/hydration";
import { type WishlistProductInput, useWishlistStore } from "@/store/wishlistStore";
import { toast } from "@/store/toastStore";

export function WishlistButton({
  product,
  className,
  withLabel = false,
}: {
  product: WishlistProductInput;
  className?: string;
  withLabel?: boolean;
}) {
  const hydrated = useStoresHydrated();
  const saved = useWishlistStore((s) => s.entries.some((e) => e.productId === product.id));
  const toggle = useWishlistStore((s) => s.toggle);
  const active = hydrated && saved;
  const label = active ? "Remove from wishlist" : "Add to wishlist";

  return (
    <button
      type="button"
      aria-label={withLabel ? undefined : `${label}: ${product.name}`}
      aria-pressed={active}
      onClick={() => {
        const added = toggle(product);
        if (added) {
          toast({
            title: "Saved to your wishlist",
            description: product.name,
            action: { label: "View wishlist", href: "/wishlist" },
          });
        }
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors",
        withLabel
          ? "h-11 rounded-control border border-border px-4 text-sm hover:bg-surface"
          : "size-10 rounded-full bg-bg/85 text-text shadow-sm backdrop-blur hover:bg-bg",
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        strokeWidth={1.5}
        className={cn("size-5", active && "fill-primary text-primary")}
      />
      {withLabel && <span>{active ? "Saved" : "Add to wishlist"}</span>}
    </button>
  );
}
