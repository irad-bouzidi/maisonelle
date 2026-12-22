"use client";

import { siteConfig } from "@/config/site";
import { itemsByBusinessType } from "@/lib/cart";
import { BUSINESS_TYPES } from "@/types/product";
import type { CartItem } from "@/types/cart";
import { CartLineItem } from "./CartLineItem";

/** Cart lines grouped under "Maisonelle Beauty" / "Maisonelle Moments". */
export function CartGroups({ items, readOnly = false }: { items: CartItem[]; readOnly?: boolean }) {
  const grouped = itemsByBusinessType(items);
  return (
    <div className="flex flex-col gap-6">
      {BUSINESS_TYPES.filter((bt) => grouped[bt].length > 0).map((bt) => (
        <section
          key={bt}
          data-theme={bt === "BEAUTY" ? "beauty" : "moments"}
          className="bg-transparent!"
          aria-labelledby={`cart-group-${bt}${readOnly ? "-ro" : ""}`}
        >
          <h2
            id={`cart-group-${bt}${readOnly ? "-ro" : ""}`}
            className="border-b border-border pb-2 text-eyebrow text-primary"
          >
            {siteConfig.storefronts[bt].name}
          </h2>
          <ul className="divide-y divide-border">
            {grouped[bt].map((item) => (
              <CartLineItem key={item.lineId} item={item} readOnly={readOnly} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
