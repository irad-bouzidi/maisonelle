import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/types/product";

function Section({
  title,
  children,
  open = false,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="group border-b border-border py-1">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-lg [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="size-4 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-text-muted">{children}</div>
    </details>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Accordion of product details: only sections with data are rendered. */
export function ProductDetails({ product }: { product: Product }) {
  const isMoments = product.businessType === "MOMENTS";
  return (
    <div className="border-t border-border">
      <Section title="Description" open>
        <Paragraphs text={product.description} />
      </Section>
      {product.ingredients && (
        <Section title="Ingredients">
          <p>{product.ingredients}</p>
        </Section>
      )}
      {product.howToUse && (
        <Section title="How to use">
          <p>{product.howToUse}</p>
        </Section>
      )}
      {isMoments && (product.customization?.length || product.leadTimeDays) ? (
        <Section title="Personalization & lead time">
          <div className="space-y-3">
            {product.customization?.length ? (
              <p>
                Every piece is personalized by hand with the details you enter above. We confirm
                every detail with you on WhatsApp before we start crafting.
              </p>
            ) : null}
            {product.leadTimeDays && (
              <p>
                Production time: about {product.leadTimeDays} working days, plus delivery. See{" "}
                <Link href="/shipping" className="underline underline-offset-4">
                  shipping
                </Link>
                .
              </p>
            )}
            <p>
              Personalized items are made just for you and generally can&apos;t be returned — see
              our{" "}
              <Link href="/returns" className="underline underline-offset-4">
                returns policy
              </Link>
              .
            </p>
          </div>
        </Section>
      ) : null}
      <Section title="Delivery & ordering">
        <p>
          Add to your cart, fill in your details at checkout and send your order on WhatsApp. We
          confirm availability, delivery fees and timing with you directly.{" "}
          <Link href="/shipping" className="underline underline-offset-4">
            Delivery information
          </Link>
        </p>
      </Section>
    </div>
  );
}
