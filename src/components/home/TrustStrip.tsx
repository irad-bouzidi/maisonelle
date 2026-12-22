import { HandHeart, MessageCircle, Truck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const items = [
  {
    icon: Truck,
    title: "Delivery across the country",
    text: "See delivery zones & timings",
    href: "/shipping",
  },
  {
    icon: HandHeart,
    title: "Handmade with care",
    text: "Every Moments piece is crafted to order",
    href: "/about",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp support",
    text: "A real person answers your questions",
    href: "/contact",
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Why Maisonelle" className="border-t border-border">
      <Container size="wide" className="grid gap-6 py-10 sm:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group flex items-center gap-4 rounded-card p-2"
          >
            <item.icon
              className="size-7 shrink-0 text-accent"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <span>
              <span className="block font-display text-lg group-hover:underline group-hover:underline-offset-4">
                {item.title}
              </span>
              <span className="block text-sm text-text-muted">{item.text}</span>
            </span>
          </Link>
        ))}
      </Container>
    </section>
  );
}
