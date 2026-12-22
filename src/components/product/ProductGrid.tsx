import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ProductSummary } from "@/types/catalog";
import { ProductCard, type ProductCardVariant } from "./ProductCard";

export function ProductGridLayout({
  children,
  columns = 4,
  className,
}: {
  children: ReactNode;
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {children}
    </ul>
  );
}

export function ProductGridEmpty({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-border px-6 py-16 text-center text-text-muted">
      {children ?? "No products here yet — please check back soon."}
    </div>
  );
}

export function ProductGrid({
  products,
  columns = 4,
  variant,
  showStorefront,
  preloadFirst = 0,
  emptyState,
  className,
}: {
  products: ProductSummary[];
  columns?: 3 | 4;
  variant?: ProductCardVariant;
  showStorefront?: boolean;
  /** Number of leading images to preload (above-the-fold LCP). */
  preloadFirst?: number;
  emptyState?: ReactNode;
  className?: string;
}) {
  if (products.length === 0) return <ProductGridEmpty>{emptyState}</ProductGridEmpty>;
  return (
    <ProductGridLayout columns={columns} className={className}>
      {products.map((product, i) => (
        <li key={product.id} className="flex">
          <ProductCard
            product={product}
            variant={variant}
            showStorefront={showStorefront}
            preload={i < preloadFirst}
            className="w-full"
          />
        </li>
      ))}
    </ProductGridLayout>
  );
}
