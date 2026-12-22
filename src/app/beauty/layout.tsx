import { CategoryNav } from "@/components/product/CategoryNav";
import { BrandsMenu } from "@/components/storefront/BrandsMenu";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";
import { getBrands, getCategories } from "@/repositories/productRepository";

export default async function BeautyLayout({ children }: LayoutProps<"/beauty">) {
  const [categories, brands] = await Promise.all([getCategories("BEAUTY"), getBrands()]);
  return (
    <div data-theme="beauty" className="flex flex-1 flex-col">
      <StorefrontHeader businessType="BEAUTY" tagline="Cosmetics & skincare">
        <CategoryNav
          businessType="BEAUTY"
          categories={categories}
          label="Beauty categories"
          className="min-w-0"
        />
        <BrandsMenu brands={brands} />
      </StorefrontHeader>
      {children}
    </div>
  );
}
