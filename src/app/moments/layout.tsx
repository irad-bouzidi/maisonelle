import { CategoryNav } from "@/components/product/CategoryNav";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";
import { getCategories } from "@/repositories/productRepository";

export default async function MomentsLayout({ children }: LayoutProps<"/moments">) {
  const occasions = await getCategories("MOMENTS");
  return (
    <div data-theme="moments" className="flex flex-1 flex-col">
      <StorefrontHeader businessType="MOMENTS" tagline="Personalized gifts & handmade creations">
        <CategoryNav
          businessType="MOMENTS"
          categories={occasions}
          label="Gift occasions"
          allLabel="All gifts"
          className="min-w-0"
        />
      </StorefrontHeader>
      {children}
    </div>
  );
}
