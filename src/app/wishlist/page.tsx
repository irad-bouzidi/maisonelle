import { Container } from "@/components/ui/Container";
import { WishlistView } from "@/components/wishlist/WishlistView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Wishlist | Maisonelle",
  description: "The beauty products and personalized gifts you saved at Maisonelle.",
  path: "/wishlist",
  noindex: true,
});

export default function WishlistPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="mb-8 text-h1">Your wishlist</h1>
      <WishlistView />
    </Container>
  );
}
