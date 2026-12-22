"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY, MIN_QUANTITY, clampQuantity } from "@/lib/cart";
import { cn } from "@/lib/cn";

export function QuantityStepper({
  value,
  onChange,
  label = "Quantity",
  size = "md",
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const h = size === "sm" ? "h-9" : "h-11";
  const btn = cn(
    "inline-flex w-9 items-center justify-center text-text-muted transition-colors hover:text-text disabled:opacity-40",
    h,
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-control border border-border bg-white/60",
        className,
      )}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(clampQuantity(value - 1))}
        disabled={value <= MIN_QUANTITY}
        aria-label="Decrease quantity"
      >
        <Minus className="size-3.5" aria-hidden="true" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={MIN_QUANTITY}
        max={MAX_QUANTITY}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(clampQuantity(Number(e.target.value)))}
        className={cn(
          "w-10 [appearance:textfield] bg-transparent text-center text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none",
          h,
        )}
      />
      <button
        type="button"
        className={btn}
        onClick={() => onChange(clampQuantity(value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
