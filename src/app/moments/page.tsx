import { Gift, PenLine, Scissors, Truck } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductListingPage } from "@/components/product/ProductListingPage";
import { CategoryTiles } from "@/components/storefront/CategoryTiles";
import { StorefrontHero } from "@/components/storefront/StorefrontHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toProductSummaries } from "@/lib/productSummary";
import { buildMetadata } from "@/lib/seo";
import {
  getAllProducts,
  getCategories,
  getFeaturedProducts,
} from "@/repositories/productRepository";

export const metadata = buildMetadata({
  title: "Maisonelle Moments | Personalized Gifts & Handmade Creations",
  description:
    "Discover Maisonelle Moments: personalized gifts and handmade creations for engagements, weddings, births, birthdays, Eid and every special moment, crafted to order with your names and dates.",
  path: "/moments",
});

const steps = [
  { icon: Gift, title: "Choose", text: "Pick a creation for your occasion." },
  { icon: PenLine, title: "Personalize", text: "Add names, dates, colours and your message." },
  { icon: Scissors, title: "We handcraft", text: "Made by hand in our atelier, just for you." },
  { icon: Truck, title: "Delivered", text: "Carefully wrapped and delivered to your door." },
];

export default async function MomentsHomePage() {
  const [occasions, featured, all] = await Promise.all([
    getCategories("MOMENTS"),
    getFeaturedProducts("MOMENTS", 4).then(toProductSummaries),
    getAllProducts({ businessType: "MOMENTS" }),
  ]);
  const leadTimes = all.map((p) => p.leadTimeDays).filter((d): d is number => Boolean(d));
  const minLead = Math.min(...leadTimes);
  const maxLead = Math.max(...leadTimes);

  return (
    <>
      <StorefrontHero
        eyebrow="Maisonelle Moments"
        title={
          <>
            Made by hand,
            <br />
            <span className="font-script text-[0.85em] text-primary">made for your moments</span>
          </>
        }
        text="Personalized keepsakes and handmade gifts that carry your names, your dates and your story — for the moments you will always remember."
        cta={{ label: "Find the perfect gift", href: "#catalog" }}
        image={{
          src: "/images/categories/engagement.webp",
          alt: "A handmade engagement keepsake, gift-wrapped",
        }}
      />
      <CategoryTiles
        id="moments-occasions"
        eyebrow="Shop by occasion"
        title="Every moment deserves a gift"
        categories={occasions}
      />

      <section aria-labelledby="moments-featured" className="pb-section-sm sm:pb-section">
        <Container size="wide">
          <SectionHeading
            eyebrow="Loved creations"
            title={<span id="moments-featured">Featured Moments</span>}
          />
          <ProductGrid products={featured} />
        </Container>
      </section>

      <section
        aria-labelledby="how-personalization"
        className="bg-surface py-section-sm sm:py-section"
      >
        <Container>
          <SectionHeading
            align="center"
            eyebrow="How personalization works"
            title={<span id="how-personalization">From your idea to their hands</span>}
            description={`Most creations are handcrafted in ${minLead}–${maxLead} working days, then delivered.`}
          />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-card bg-bg p-6 text-center">
                <s.icon
                  className="mx-auto size-7 text-accent"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <p className="mt-4 text-eyebrow text-[0.65rem] text-text-muted">Step {i + 1}</p>
                <h3 className="mt-1 text-h3">{s.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ProductListingPage
        id="catalog"
        headingLevel="h2"
        eyebrow="All creations"
        title="Personalized gifts & handmade creations"
        products={await toProductSummaries(all)}
        path="/moments"
      />
    </>
  );
}
