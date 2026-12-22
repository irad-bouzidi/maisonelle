import { Clock, PackageCheck, PackageX, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { brandPath } from "@/lib/urls";
import type { Brand, Product } from "@/types/product";

export function ProductInfo({ product, brand }: { product: Product; brand?: Brand | null }) {
  const isMoments = product.businessType === "MOMENTS";
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-eyebrow text-primary">
          {siteConfig.storefronts[product.businessType].name}
        </span>
        {isMoments && (
          <Badge variant="accent">
            <Sparkles className="size-3" aria-hidden="true" /> Handmade
          </Badge>
        )}
        {isMoments && product.customization?.length ? (
          <Badge variant="outline">Personalized</Badge>
        ) : null}
      </div>

      {brand && (
        <Link
          href={brandPath(brand.slug)}
          className="w-fit text-sm tracking-wider text-text-muted uppercase underline-offset-4 hover:text-text hover:underline"
        >
          {brand.name}
        </Link>
      )}

      <h1 className="text-h1">{product.name}</h1>
      <Price amount={product.price} compareAt={product.compareAtPrice} size="lg" />
      <p className="text-body-lg text-text-muted">{product.shortDescription}</p>

      <ul className="flex flex-col gap-2 text-sm">
        <li className="flex items-center gap-2">
          {product.inStock ? (
            <>
              <PackageCheck className="size-4 text-success" aria-hidden="true" />
              {isMoments ? "Made to order" : "In stock"}
            </>
          ) : (
            <>
              <PackageX className="size-4 text-danger" aria-hidden="true" /> Currently sold out
            </>
          )}
        </li>
        {isMoments && product.leadTimeDays && (
          <li className="flex items-center gap-2">
            <Clock className="size-4 text-accent" aria-hidden="true" />
            Handcrafted in about {product.leadTimeDays} working days, then shipped
          </li>
        )}
        {product.volume && (
          <li className="flex items-center gap-2 text-text-muted">Size: {product.volume}</li>
        )}
      </ul>
    </div>
  );
}
