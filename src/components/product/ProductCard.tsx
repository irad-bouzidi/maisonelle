import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { cn } from "@/lib/cn";
import { productPath } from "@/lib/urls";
import type { ProductSummary } from "@/types/catalog";
import { WishlistButton } from "./WishlistButton";

export type ProductCardVariant = "default" | "compact";

/**
 * The one product card used everywhere (both storefronts, homepage, search,
 * wishlist). Theme tokens give it the Beauty or Moments look.
 */
export function ProductCard({
  product,
  variant = "default",
  showStorefront = false,
  preload = false,
  className,
}: {
  product: ProductSummary;
  variant?: ProductCardVariant;
  /** Show which storefront the product belongs to (mixed lists). */
  showStorefront?: boolean;
  preload?: boolean;
  className?: string;
}) {
  const href = productPath(product);
  const compact = variant === "compact";

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative overflow-hidden rounded-card bg-surface">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={1200}
            height={1500}
            sizes={
              compact
                ? "(min-width: 1024px) 15vw, 40vw"
                : "(min-width: 1280px) 22vw, (min-width: 640px) 30vw, 46vw"
            }
            preload={preload}
            className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <Badge variant="primary">Sale</Badge>
          )}
          {!product.inStock && <Badge variant="muted">Sold out</Badge>}
        </div>
        <WishlistButton product={product} className="absolute top-2.5 right-2.5" />
      </div>

      <div className={cn("flex flex-1 flex-col pt-3", compact ? "gap-0.5" : "gap-1")}>
        {showStorefront && (
          <p className="text-eyebrow text-[0.625rem] text-primary">
            {siteConfig.storefronts[product.businessType].name}
          </p>
        )}
        {product.brand && !compact && (
          <p className="text-xs tracking-wider text-text-muted uppercase">{product.brand}</p>
        )}
        <h3 className={cn("font-display leading-snug", compact ? "text-base" : "text-lg")}>
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>
        {product.personalizable && product.businessType === "MOMENTS" && !compact && (
          <p className="text-xs text-accent">Personalizable · Handmade</p>
        )}
        <Price
          amount={product.price}
          compareAt={product.compareAtPrice}
          size="sm"
          className="mt-auto pt-1"
        />
      </div>
    </article>
  );
}
