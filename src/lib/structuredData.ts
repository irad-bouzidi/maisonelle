import { siteConfig } from "@/config/site";
import { absoluteUrl, productPath } from "@/lib/urls";
import type { ProductSummary } from "@/types/catalog";
import type { Brand, Product } from "@/types/product";

const SCHEMA = "https://schema.org";

export function organizationJsonLd() {
  return {
    "@context": SCHEMA,
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.svg"),
    description: siteConfig.description,
    sameAs: [siteConfig.contact.instagram].filter(Boolean),
    contactPoint: siteConfig.contact.phone
      ? [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            contactType: "customer service",
          },
        ]
      : undefined,
  };
}

export function websiteJsonLd() {
  return {
    "@context": SCHEMA,
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function productJsonLd(product: Product, brand?: Brand | null) {
  return {
    "@context": SCHEMA,
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => absoluteUrl(i.src)),
    description: product.shortDescription,
    sku: product.id,
    category: siteConfig.storefronts[product.businessType].name,
    ...(brand ? { brand: { "@type": "Brand", name: brand.name } } : {}),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(productPath(product)),
      price: product.price.toFixed(3),
      priceCurrency: siteConfig.currency,
      availability: product.inStock ? `${SCHEMA}/InStock` : `${SCHEMA}/OutOfStock`,
      itemCondition: `${SCHEMA}/NewCondition`,
      seller: { "@id": absoluteUrl("/#organization") },
    },
  };
}

export function collectionJsonLd({
  name,
  description,
  path,
  products,
}: {
  name: string;
  description?: string;
  path: string;
  products: ProductSummary[];
}) {
  return {
    "@context": SCHEMA,
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(productPath(p)),
        name: p.name,
      })),
    },
  };
}
