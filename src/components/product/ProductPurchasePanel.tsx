"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import {
  type CustomizationValues,
  fromCartCustomization,
  toCartCustomization,
  validateCustomization,
} from "@/lib/customization";
import { formatPrice } from "@/lib/format";
import { buildLineId, unitPriceFor } from "@/lib/cart";
import { useCartStore } from "@/store/cartStore";
import { useStoresHydrated } from "@/store/hydration";
import { toast } from "@/store/toastStore";
import { type Product, requiresCustomization } from "@/types/product";
import { AddToCartButton } from "./AddToCartButton";
import { CustomizationForm } from "./CustomizationForm";
import { WishlistButton } from "./WishlistButton";

/**
 * Customization form + quantity + add to cart + wishlist for one product.
 * Opening the product page with `?edit=<lineId>` prefills the form from that
 * cart line and saves the changes back to it.
 */
export function ProductPurchasePanel({ product }: { product: Product }) {
  const fields = useMemo(() => product.customization ?? [], [product.customization]);
  const idPrefix = useId();
  const router = useRouter();
  const hydrated = useStoresHydrated();
  const [values, setValues] = useState<CustomizationValues>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [quantity, setQuantity] = useState(1);
  const [editLineId, setEditLineId] = useState<string | null>(null);

  // Edit mode: prefill from the cart line once the stored cart is loaded.
  useEffect(() => {
    if (!hydrated) return;
    const lineId = new URLSearchParams(window.location.search).get("edit");
    if (!lineId) return;
    const line = useCartStore
      .getState()
      .items.find((i) => i.lineId === lineId && i.productId === product.id);
    if (!line) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time prefill from external store
    setValues(fromCartCustomization(fields, line.customization));
    setQuantity(line.quantity);
    setEditLineId(line.lineId);
  }, [hydrated, fields, product.id]);

  const errors = useMemo(() => validateCustomization(fields, values), [fields, values]);
  const valid = Object.keys(errors).length === 0;
  const customization = useMemo(() => toCartCustomization(fields, values), [fields, values]);
  const unitPrice = unitPriceFor(product.price, customization);
  const missing = fields.filter((f) => errors[f.id]).map((f) => f.label);

  const cartProduct = {
    id: product.id,
    slug: product.slug,
    businessType: product.businessType,
    name: product.name,
    price: product.price,
    image: product.images[0]?.src ?? "",
  };

  const reset = () => {
    setValues({});
    setTouched({});
    setQuantity(1);
  };

  const saveEdit = () => {
    if (!editLineId) return;
    const store = useCartStore.getState();
    store.updateCustomization(editLineId, customization);
    store.updateQuantity(buildLineId(product.id, customization), quantity);
    toast({ title: "Cart updated", description: product.name });
    router.push("/cart");
  };

  return (
    <div className="flex flex-col gap-6">
      {fields.length > 0 && (
        <section
          aria-labelledby={`${idPrefix}-personalize`}
          className="rounded-card border border-border bg-surface/50 p-5 sm:p-6"
        >
          <h2 id={`${idPrefix}-personalize`} className="mb-1 text-h3">
            {product.businessType === "MOMENTS"
              ? "Personalize your creation"
              : "Add a personal touch"}
          </h2>
          <p className="mb-5 text-sm text-text-muted">
            Fields marked <span className="text-primary">*</span> are required.
          </p>
          <CustomizationForm
            fields={fields}
            values={values}
            errors={errors}
            touched={touched}
            idPrefix={idPrefix}
            onChange={(id, value) => {
              setValues((v) => ({ ...v, [id]: value }));
              setTouched((t) => ({ ...t, [id]: true }));
            }}
            onBlur={(id) => setTouched((t) => ({ ...t, [id]: true }))}
          />

          {customization.length > 0 && (
            <div
              className="mt-6 rounded-control border border-dashed border-border bg-bg p-4"
              aria-live="polite"
            >
              <p className="mb-2 text-eyebrow text-[0.65rem] text-text-muted">
                Your personalization
              </p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {customization.map((c) => (
                  <div key={c.fieldId} className="contents">
                    <dt className="text-text-muted">{c.label}</dt>
                    <dd className="font-medium break-words">
                      {c.value}
                      {c.priceDelta ? (
                        <span className="ml-1 font-normal text-text-muted">
                          (+{formatPrice(c.priceDelta)})
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-text-muted">Total</span>
          <span className="text-lg font-medium" aria-live="polite">
            {formatPrice(unitPrice * quantity)}
          </span>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} />
          {editLineId ? (
            <div className="flex flex-1 flex-col gap-2">
              <Button size="lg" className="w-full" disabled={!valid} onClick={saveEdit}>
                Save changes
              </Button>
            </div>
          ) : (
            <AddToCartButton
              product={cartProduct}
              quantity={quantity}
              customization={customization}
              disabled={!product.inStock || !valid}
              disabledReason={
                !product.inStock
                  ? "This product is currently sold out."
                  : missing.length
                    ? `Please complete: ${missing.join(", ")}.`
                    : undefined
              }
              onAdded={fields.length ? reset : undefined}
            />
          )}
        </div>
        <WishlistButton
          withLabel
          className="w-full"
          product={{
            id: product.id,
            slug: product.slug,
            businessType: product.businessType,
            name: product.name,
            image: product.images[0]?.src ?? "",
            price: product.price,
            requiresCustomization: requiresCustomization(product),
          }}
        />
      </div>
    </div>
  );
}
