"use client";

import { Heart, PenLine, ShoppingBag, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/cart/EmptyState";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGridLayout } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { loadCatalogIndex } from "@/lib/catalogClient";
import { useStoresHydrated } from "@/store/hydration";
import { toast } from "@/store/toastStore";
import { useWishlistStore } from "@/store/wishlistStore";
import type { ProductSummary } from "@/types/catalog";
import type { WishlistEntry } from "@/types/cart";
import { BUSINESS_TYPES } from "@/types/product";

/** Fallback summary from the stored snapshot (used until the catalog index loads). */
function fromSnapshot(e: WishlistEntry): ProductSummary {
  return {
    id: e.productId,
    slug: e.slug,
    businessType: e.businessType,
    name: e.name,
    shortDescription: "",
    price: e.price,
    image: e.image,
    imageAlt: e.name,
    categories: [],
    tags: [],
    inStock: true,
    requiresCustomization: e.requiresCustomization,
    personalizable: e.requiresCustomization,
    featured: false,
    createdAt: e.addedAt,
  };
}

export function WishlistView() {
  const hydrated = useStoresHydrated();
  const entries = useWishlistStore((s) => s.entries);
  const moveToCart = useWishlistStore((s) => s.moveToCart);
  const remove = useWishlistStore((s) => s.remove);
  const router = useRouter();
  const [catalog, setCatalog] = useState<Map<string, ProductSummary> | null>(null);

  useEffect(() => {
    loadCatalogIndex()
      .then((index) => setCatalog(new Map(index.products.map((p) => [p.id, p]))))
      .catch(() => setCatalog(new Map()));
  }, []);

  if (!hydrated) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading"
        className="h-64 animate-pulse rounded-card bg-surface"
      />
    );
  }
  if (entries.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        text="Tap the heart on any product to save it here — from either storefront."
      />
    );
  }

  return (
    <div className="flex flex-col gap-12">
      {BUSINESS_TYPES.map((bt) => {
        const group = entries.filter((e) => e.businessType === bt);
        if (group.length === 0) return null;
        return (
          <section
            key={bt}
            data-theme={bt === "BEAUTY" ? "beauty" : "moments"}
            className="bg-transparent!"
            aria-labelledby={`wl-${bt}`}
          >
            <h2 id={`wl-${bt}`} className="mb-6 border-b border-border pb-3 text-h3">
              {siteConfig.storefronts[bt].name}{" "}
              <span className="text-base text-text-muted">({group.length})</span>
            </h2>
            <ProductGridLayout>
              {group.map((entry) => {
                const product = catalog?.get(entry.productId) ?? fromSnapshot(entry);
                return (
                  <li key={entry.productId} className="flex flex-col gap-3">
                    <ProductCard product={product} className="flex-1" />
                    <div className="flex gap-2">
                      {entry.requiresCustomization ? (
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            const { redirectTo } = moveToCart(entry.productId);
                            if (redirectTo) router.push(redirectTo);
                          }}
                        >
                          <PenLine className="size-3.5" aria-hidden="true" /> Personalize
                          <span className="sr-only"> {entry.name}</span>
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="flex-1"
                          disabled={!product.inStock}
                          onClick={() => {
                            moveToCart(entry.productId);
                            toast({
                              title: "Moved to cart",
                              description: entry.name,
                              action: { label: "View cart", href: "/cart" },
                            });
                          }}
                        >
                          <ShoppingBag className="size-3.5" aria-hidden="true" />
                          {product.inStock ? "Add to cart" : "Sold out"}
                          <span className="sr-only"> {entry.name}</span>
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => remove(entry.productId)}
                        aria-label={`Remove ${entry.name} from wishlist`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ProductGridLayout>
          </section>
        );
      })}
    </div>
  );
}
