"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { ProductGridLayout } from "./ProductGrid";
import { type SortableItem, parseSort, sortItems } from "./sorting";

export interface SortableNode extends SortableItem {
  id: string;
  node: ReactNode;
}

/**
 * Re-orders server-rendered product cards according to `?sort=`. The cards
 * themselves stay server components; only their order is decided here.
 */
export function SortableProductList({ items }: { items: SortableNode[] }) {
  const sort = parseSort(useSearchParams().get("sort"));
  return <StaticProductList items={sortItems(items, sort)} />;
}

export function StaticProductList({ items }: { items: SortableNode[] }) {
  return (
    <ProductGridLayout>
      {items.map((item) => (
        <li key={item.id} className="flex">
          {item.node}
        </li>
      ))}
    </ProductGridLayout>
  );
}
