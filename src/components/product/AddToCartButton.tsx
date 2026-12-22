"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { toast } from "@/store/toastStore";
import type { CartCustomization, CartProductInput } from "@/types/cart";

/**
 * Adds a product (with its customization) to the shared cart. Disabled until
 * the required customization is valid.
 */
export function AddToCartButton({
  product,
  quantity,
  customization,
  disabled,
  disabledReason,
  onAdded,
  label = "Add to cart",
}: {
  product: CartProductInput;
  quantity: number;
  customization: CartCustomization[];
  disabled?: boolean;
  disabledReason?: string;
  onAdded?: () => void;
  label?: string;
}) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <div className="flex flex-1 flex-col gap-2">
      <Button
        size="lg"
        className="w-full"
        disabled={disabled}
        aria-describedby={disabled && disabledReason ? "add-to-cart-reason" : undefined}
        onClick={() => {
          addItem(product, quantity, customization);
          toast({
            title: "Added to cart",
            description: `${product.name}${quantity > 1 ? ` × ${quantity}` : ""}`,
            action: { label: "View cart", href: "/cart" },
          });
          onAdded?.();
        }}
      >
        <ShoppingBag className="size-4" aria-hidden="true" />
        {label}
      </Button>
      {disabled && disabledReason && (
        <p id="add-to-cart-reason" className="text-xs text-text-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
