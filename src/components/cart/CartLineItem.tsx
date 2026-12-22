"use client";

import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { lineTotal } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { productPath } from "@/lib/urls";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types/cart";

/**
 * One cart line. Shared by the cart page, the checkout summary (`readOnly`)
 * and any future mini-cart.
 */
export function CartLineItem({ item, readOnly = false }: { item: CartItem; readOnly?: boolean }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateNote = useCartStore((s) => s.updateNote);
  const dismissPriceChange = useCartStore((s) => s.dismissPriceChange);
  const [noteOpen, setNoteOpen] = useState(Boolean(item.note));
  const href = productPath(item);
  const noteId = `note-${item.lineId}`;

  return (
    <li className={cn("flex gap-4 py-5", readOnly && "py-4")}>
      <Link href={href} className="shrink-0" tabIndex={-1} aria-hidden="true">
        <Image
          src={item.image}
          alt=""
          width={160}
          height={200}
          sizes="96px"
          className={cn(
            "aspect-[4/5] rounded-card bg-surface object-cover",
            readOnly ? "w-16" : "w-20 sm:w-24",
          )}
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={href}
              className="font-display text-lg leading-snug hover:underline hover:underline-offset-4"
            >
              {item.name}
            </Link>
            <p className="text-sm text-text-muted">
              {formatPrice(item.unitPrice)}
              {readOnly && ` × ${item.quantity}`}
            </p>
          </div>
          <p className="shrink-0 font-medium">{formatPrice(lineTotal(item))}</p>
        </div>

        {item.priceChange && !readOnly && (
          <p className="rounded-box bg-accent-soft px-3 py-1.5 text-xs" role="status">
            Price updated from {formatPrice(item.priceChange.from)} to{" "}
            {formatPrice(item.priceChange.to)}.{" "}
            <button
              type="button"
              className="underline"
              onClick={() => dismissPriceChange(item.lineId)}
            >
              OK
            </button>
          </p>
        )}

        {item.customization.length > 0 && (
          <div className="rounded-box bg-surface/70 px-3 py-2 text-sm">
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
              {item.customization.map((c) => (
                <div key={c.fieldId} className="contents">
                  <dt className="text-text-muted">{c.label}:</dt>
                  <dd className="break-words">
                    {c.value}
                    {c.priceDelta ? (
                      <span className="text-text-muted"> (+{formatPrice(c.priceDelta)})</span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
            {!readOnly && (
              <Link
                href={`${href}?edit=${encodeURIComponent(item.lineId)}`}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline"
              >
                <Pencil className="size-3" aria-hidden="true" /> Edit personalization
                <span className="sr-only"> for {item.name}</span>
              </Link>
            )}
          </div>
        )}

        {readOnly && item.note && <p className="text-sm text-text-muted">Note: {item.note}</p>}

        {!readOnly && (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <QuantityStepper
                size="sm"
                value={item.quantity}
                onChange={(q) => updateQuantity(item.lineId, q)}
                label={`Quantity for ${item.name}`}
              />
              <button
                type="button"
                onClick={() => setNoteOpen((o) => !o)}
                aria-expanded={noteOpen}
                aria-controls={noteId}
                className="text-xs text-text-muted underline-offset-4 hover:text-text hover:underline"
              >
                {noteOpen ? "Hide note" : item.note ? "Edit note" : "Add a note"}
              </button>
              <button
                type="button"
                onClick={() => removeItem(item.lineId)}
                className="ml-auto inline-flex items-center gap-1 text-xs text-text-muted hover:text-danger"
              >
                <Trash2 className="size-3.5" aria-hidden="true" /> Remove
                <span className="sr-only"> {item.name}</span>
              </button>
            </div>
            {noteOpen && (
              <div id={noteId}>
                <label htmlFor={`${noteId}-input`} className="sr-only">
                  Note for {item.name}
                </label>
                <textarea
                  id={`${noteId}-input`}
                  rows={2}
                  maxLength={200}
                  defaultValue={item.note}
                  onBlur={(e) => updateNote(item.lineId, e.target.value)}
                  placeholder="Anything we should know about this item?"
                  className="w-full rounded-box border border-border bg-white/70 px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            )}
          </>
        )}
      </div>
    </li>
  );
}
