import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cart | Maisonelle",
  description:
    "Your Maisonelle shopping cart: beauty products and personalized gifts in one order.",
  path: "/cart",
  noindex: true,
});

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="mb-8 text-h1">Your cart</h1>
      <CartView />
    </Container>
  );
}
