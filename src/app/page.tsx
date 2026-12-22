import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowOrderingWorks } from "@/components/home/HowOrderingWorks";
import { StoryTeaser } from "@/components/home/StoryTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { TwoWorlds } from "@/components/home/TwoWorlds";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData";

export const metadata = buildMetadata({
  title: "Maisonelle | Beauty, Gifts & Special Moments",
  description:
    "Maisonelle brings together curated cosmetics and skincare with personalized, handmade gifts for engagements, weddings, births and every special moment. Order easily on WhatsApp.",
  path: "/",
});

/** The parent-brand homepage (neutral Maisonelle theme). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoWorlds />
      <FeaturedProducts businessType="BEAUTY" />
      <FeaturedProducts businessType="MOMENTS" />
      <StoryTeaser />
      <HowOrderingWorks />
      <Testimonials />
      <TrustStrip />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
    </>
  );
}
