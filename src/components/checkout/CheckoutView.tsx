"use client";

import { CheckCircle2, Copy, MessageCircle, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CartGroups } from "@/components/cart/CartGroups";
import { EmptyState } from "@/components/cart/EmptyState";
import { ListSkeleton } from "@/components/cart/Skeleton";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import {
  type CustomerFormValues,
  customerSchema,
  emptyCustomer,
  validateCustomer,
} from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl, generateOrderReference } from "@/lib/whatsapp";
import { selectSubtotal, useCartStore } from "@/store/cartStore";
import { useStoresHydrated } from "@/store/hydration";
import { toast } from "@/store/toastStore";

const STORAGE_KEY = "maisonelle-checkout";

type TextField = Exclude<keyof CustomerFormValues, "consent">;

const FIELDS: {
  id: TextField;
  label: string;
  required: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  help?: string;
  multiline?: boolean;
}[] = [
  { id: "fullName", label: "Full name", required: true, autoComplete: "name" },
  {
    id: "phone",
    label: "Phone",
    required: true,
    type: "tel",
    autoComplete: "tel",
    placeholder: "+216 XX XXX XXX",
  },
  { id: "city", label: "City / governorate", required: true, autoComplete: "address-level2" },
  { id: "address", label: "Delivery address", required: true, autoComplete: "street-address" },
  {
    id: "preferredDate",
    label: "Preferred delivery date",
    required: false,
    type: "date",
    help: "Optional — useful when a gift is for a specific occasion.",
  },
  {
    id: "note",
    label: "Order note",
    required: false,
    multiline: true,
    placeholder: "Gift wrapping, delivery instructions…",
  },
];

interface Confirmation {
  reference: string;
  message: string;
  url: string;
}

function openWhatsApp(url: string) {
  const mobile = window.matchMedia("(pointer: coarse)").matches;
  if (mobile) window.location.href = url;
  else window.open(url, "_blank", "noopener,noreferrer");
}

export function CheckoutView() {
  const hydrated = useStoresHydrated();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectSubtotal);
  const clearCart = useCartStore((s) => s.clear);
  const [values, setValues] = useState<CustomerFormValues>(emptyCustomer);
  const [touched, setTouched] = useState<Partial<Record<keyof CustomerFormValues, boolean>>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [cartCleared, setCartCleared] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  // Restore the form after a reload (sessionStorage only: never persisted long-term).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage
      if (saved) setValues({ ...emptyCustomer, ...JSON.parse(saved) });
    } catch {
      // ignore unavailable storage
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      // ignore unavailable storage
    }
  }, [values]);

  useEffect(() => {
    if (confirmation) confirmationRef.current?.focus();
  }, [confirmation]);

  const errors = validateCustomer(values);
  const showError = (id: keyof CustomerFormValues) => (touched[id] ? errors[id] : undefined);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(emptyCustomer).map((k) => [k, true]));
    setTouched(allTouched);
    const parsed = customerSchema.safeParse(values);
    if (!parsed.success) {
      const first = parsed.error.issues[0]?.path[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${String(first)}"]`)?.focus();
      return;
    }
    const reference = generateOrderReference();
    const message = buildOrderMessage(items, parsed.data, { reference });
    const url = buildWhatsAppUrl(message);
    setConfirmation({ reference, message, url });
    openWhatsApp(url);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Order text copied", description: "Paste it into a WhatsApp chat with us." });
    } catch {
      toast({ title: "Copy failed", description: "Please select the text and copy it manually." });
    }
  };

  if (!hydrated) return <ListSkeleton />;

  if (confirmation) {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center outline-none sm:p-10"
        aria-labelledby="confirm-heading"
        role="region"
      >
        <CheckCircle2
          className="mx-auto size-12 text-success"
          strokeWidth={1.25}
          aria-hidden="true"
        />
        <h2 id="confirm-heading" className="mt-4 text-h2">
          Your order is ready in WhatsApp
        </h2>
        <p className="mt-3 text-text-muted">
          Just press <strong className="text-text">send</strong> in WhatsApp. We will confirm
          availability, delivery and payment with you there.
        </p>
        <p className="mt-5 text-sm">
          Order reference: <strong className="font-mono">{confirmation.reference}</strong>
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button onClick={() => openWhatsApp(confirmation.url)}>
            <MessageCircle className="size-4" aria-hidden="true" /> Open WhatsApp again
          </Button>
          <Button variant="secondary" onClick={() => copy(confirmation.message)}>
            <Copy className="size-4" aria-hidden="true" /> Copy order text
          </Button>
        </div>
        <details className="mt-6 text-left">
          <summary className="cursor-pointer text-sm text-text-muted">
            Show the order message
          </summary>
          <pre className="mt-3 max-h-80 overflow-auto rounded-box bg-bg p-4 font-sans text-xs whitespace-pre-wrap">
            {confirmation.message}
          </pre>
        </details>
        <div className="mt-8 border-t border-border pt-6">
          {cartCleared ? (
            <p className="text-sm text-text-muted" role="status">
              Your cart has been cleared. Thank you!{" "}
              <Link href="/" className="underline underline-offset-4">
                Back to the homepage
              </Link>
            </p>
          ) : (
            <>
              <p className="text-sm text-text-muted">Have you sent the message?</p>
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                <Button
                  size="sm"
                  onClick={() => {
                    clearCart();
                    setCartCleared(true);
                    sessionStorage.removeItem(STORAGE_KEY);
                  }}
                >
                  Yes, clear my cart
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirmation(null)}>
                  Keep my cart
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        text="Add something you love before checking out. Your cart is shared between both storefronts."
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-14">
      <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="details-heading">
        <h2 id="details-heading" className="mb-1 text-h3">
          Your details
        </h2>
        <p className="mb-6 text-sm text-text-muted">
          No account or online payment needed: your order is sent to us on WhatsApp. Fields marked{" "}
          <span className="text-primary">*</span> are required.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {FIELDS.map((field) => {
            const error = showError(field.id);
            const describedBy =
              [field.help && `${field.id}-help`, error && `${field.id}-error`]
                .filter(Boolean)
                .join(" ") || undefined;
            const common = {
              id: field.id,
              name: field.id,
              value: values[field.id],
              required: field.required,
              "aria-required": field.required || undefined,
              "aria-invalid": error ? true : undefined,
              "aria-describedby": describedBy,
              autoComplete: field.autoComplete,
              placeholder: field.placeholder,
              onBlur: () => setTouched((t) => ({ ...t, [field.id]: true })),
            };
            return (
              <div
                key={field.id}
                className={field.multiline || field.id === "address" ? "sm:col-span-2" : undefined}
              >
                <Label htmlFor={field.id} required={field.required}>
                  {field.label}
                </Label>
                {field.multiline ? (
                  <Textarea
                    {...common}
                    rows={3}
                    onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  />
                ) : (
                  <Input
                    {...common}
                    type={field.type ?? "text"}
                    onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  />
                )}
                {field.help && (
                  <p id={`${field.id}-help`} className="mt-1.5 text-xs text-text-muted">
                    {field.help}
                  </p>
                )}
                {error && (
                  <p id={`${field.id}-error`} className="mt-1.5 text-xs text-danger" role="alert">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => {
                setValues((v) => ({ ...v, consent: e.target.checked }));
                setTouched((t) => ({ ...t, consent: true }));
              }}
              aria-invalid={showError("consent") ? true : undefined}
              aria-describedby={showError("consent") ? "consent-error" : undefined}
              className="mt-0.5 size-4 accent-[var(--color-primary)]"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="underline underline-offset-4" target="_blank">
                terms & conditions
              </Link>{" "}
              and the{" "}
              <Link href="/privacy" className="underline underline-offset-4" target="_blank">
                privacy policy
              </Link>
              . <span className="text-primary">*</span>
            </span>
          </label>
          {showError("consent") && (
            <p id="consent-error" className="mt-1.5 text-xs text-danger" role="alert">
              {showError("consent")}
            </p>
          )}
        </div>

        <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
          <MessageCircle className="size-4" aria-hidden="true" /> Send order on WhatsApp
        </Button>
        <p className="mt-3 text-xs text-text-muted">
          WhatsApp opens with your order ready to send. Nothing is charged online.
        </p>
      </form>

      <aside
        aria-labelledby="checkout-summary"
        className="h-fit rounded-card border border-border bg-surface p-6 lg:sticky lg:top-28"
      >
        <div className="mb-2 flex items-baseline justify-between">
          <h2 id="checkout-summary" className="text-h3">
            Order summary
          </h2>
          <Link href="/cart" className="text-xs underline underline-offset-4">
            Edit cart
          </Link>
        </div>
        <CartGroups items={items} readOnly />
        <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-text-muted">Subtotal</dt>
            <dd className="font-medium">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-text-muted">Delivery</dt>
            <dd>To be confirmed</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-text-muted">
          Personalized items are made for you and generally can&apos;t be returned. See our{" "}
          <Link href="/returns" className="underline underline-offset-4">
            returns policy
          </Link>
          .
        </p>
        <ButtonLink href="/cart" variant="ghost" size="sm" className="mt-3 w-full">
          Back to cart
        </ButtonLink>
      </aside>
    </div>
  );
}
