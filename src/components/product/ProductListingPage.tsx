import { Suspense, type ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { collectionJsonLd } from "@/lib/structuredData";
import type { ProductSummary } from "@/types/catalog";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { ProductCard } from "./ProductCard";
import { ProductGridEmpty } from "./ProductGrid";
import { SortAndFilter, SortAndFilterFallback } from "./SortAndFilter";
import { type SortableNode, SortableProductList, StaticProductList } from "./SortableProductList";
import { sortItems } from "./sorting";

/**
 * Shared listing template used by the storefront homes, category pages and
 * brand pages: heading, description, optional category nav, sort, grid.
 */
export function ProductListingPage({
  title,
  description,
  eyebrow,
  products,
  breadcrumbs,
  categoryNav,
  header,
  headingLevel = "h1",
  emptyState,
  id,
  path,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  products: ProductSummary[];
  breadcrumbs?: BreadcrumbItem[];
  categoryNav?: ReactNode;
  /** Custom header content (e.g. brand logo) rendered instead of the default heading. */
  header?: ReactNode;
  headingLevel?: "h1" | "h2";
  emptyState?: ReactNode;
  id?: string;
  /** Page path: when set, emits CollectionPage + ItemList JSON-LD. */
  path?: string;
}) {
  const Heading = headingLevel;
  const items: SortableNode[] = sortItems(
    products.map((p, i) => ({
      id: p.id,
      price: p.price,
      createdAt: p.createdAt,
      featured: p.featured,
      node: <ProductCard product={p} preload={headingLevel === "h1" && i < 2} className="w-full" />,
    })),
    "featured",
  );

  return (
    <section id={id} aria-labelledby={id ? `${id}-heading` : undefined} className="py-10 sm:py-14">
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6" />}
        {header ?? (
          <div className="mb-8 max-w-2xl">
            {eyebrow && <p className="mb-3 text-eyebrow text-primary">{eyebrow}</p>}
            <Heading
              id={id ? `${id}-heading` : undefined}
              className={headingLevel === "h1" ? "text-h1" : "text-h2"}
            >
              {title}
            </Heading>
            {description && <p className="mt-3 text-text-muted">{description}</p>}
          </div>
        )}
        {categoryNav && <div className="mb-8">{categoryNav}</div>}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
          <p className="text-sm text-text-muted" aria-live="polite">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
          {products.length > 1 && (
            <Suspense fallback={<SortAndFilterFallback />}>
              <SortAndFilter />
            </Suspense>
          )}
        </div>

        {products.length === 0 ? (
          <ProductGridEmpty>{emptyState}</ProductGridEmpty>
        ) : (
          <Suspense fallback={<StaticProductList items={items} />}>
            <SortableProductList items={items} />
          </Suspense>
        )}
      </Container>
      {path && <JsonLd data={collectionJsonLd({ name: title, description, path, products })} />}
    </section>
  );
}
