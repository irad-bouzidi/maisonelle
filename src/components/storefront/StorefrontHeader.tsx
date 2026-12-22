import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { storefrontPath } from "@/lib/urls";
import type { BusinessType } from "@/types/product";

/**
 * Storefront sub-header: the storefront label plus its secondary navigation.
 * Shared by Beauty and Moments; the theme comes from the surrounding wrapper.
 */
export function StorefrontHeader({
  businessType,
  tagline,
  children,
}: {
  businessType: BusinessType;
  tagline: string;
  children: ReactNode;
}) {
  const { name } = siteConfig.storefronts[businessType];
  return (
    <div className="border-b border-border bg-surface/60">
      <Container
        size="wide"
        className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between"
      >
        <Link href={storefrontPath(businessType)} className="group w-fit">
          <span className="font-display text-2xl tracking-wide">{name}</span>
          <span className="block text-xs text-text-muted">{tagline}</span>
        </Link>
        <div className="flex min-w-0 items-center gap-2">{children}</div>
      </Container>
    </div>
  );
}
