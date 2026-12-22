import { CheckoutView } from "@/components/checkout/CheckoutView";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Checkout | Maisonelle",
  description: "Enter your delivery details and send your Maisonelle order on WhatsApp.",
  path: "/checkout",
  noindex: true,
});

export default function CheckoutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="mb-8 text-h1">Checkout</h1>
      <CheckoutView />
    </Container>
  );
}
