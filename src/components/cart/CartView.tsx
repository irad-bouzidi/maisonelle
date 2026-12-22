"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { selectItemCount, selectSubtotal, useCartStore } from "@/store/cartStore";
import { useStoresHydrated } from "@/store/hydration";
import { CartGroups } from "./CartGroups";
import { EmptyState } from "./EmptyState";
import { ListSkeleton } from "./Skeleton";

export function CartView() {
  const hydrated = useStoresHydrated();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectSubtotal);
  const count = useCartStore(selectItemCount);

  if (!hydrated) return <ListSkeleton />;
  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        text="Discover skincare and beauty essentials, or create a personalized gift for someone special."
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
      <div>
        <CartGroups items={items} />
        <p className="mt-8 text-sm text-text-muted">
          Continue shopping:{" "}
          <Link
            href={siteConfig.storefronts.BEAUTY.basePath}
            className="text-text underline underline-offset-4"
          >
            {siteConfig.storefronts.BEAUTY.name}
          </Link>{" "}
          ·{" "}
          <Link
            href={siteConfig.storefronts.MOMENTS.basePath}
            className="text-text underline underline-offset-4"
          >
            {siteConfig.storefronts.MOMENTS.name}
          </Link>
        </p>
      </div>
      <aside
        aria-labelledby="summary-heading"
        className="h-fit rounded-card border border-border bg-surface p-6 lg:sticky lg:top-28"
      >
        <h2 id="summary-heading" className="text-h3">
          Order summary
        </h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-text-muted">
              Subtotal ({count} {count === 1 ? "item" : "items"})
            </dt>
            <dd className="font-medium" aria-live="polite">
              {formatPrice(subtotal)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-text-muted">Delivery</dt>
            <dd className="text-right">Confirmed on WhatsApp</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-text-muted">
          Delivery fees and timing depend on your city.{" "}
          <Link href="/shipping" className="underline underline-offset-4">
            Delivery information
          </Link>
        </p>
        <ButtonLink href="/checkout" size="lg" className="mt-6 w-full">
          Proceed to checkout
        </ButtonLink>
      </aside>
    </div>
  );
}
