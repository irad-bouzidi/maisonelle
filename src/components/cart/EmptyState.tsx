import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function EmptyState({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-card border border-dashed border-border px-6 py-16 text-center">
      <Icon className="size-10 text-accent" strokeWidth={1.25} aria-hidden="true" />
      <h2 className="mt-5 text-h2">{title}</h2>
      <p className="mt-2 max-w-md text-text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={siteConfig.storefronts.BEAUTY.basePath}>Shop Beauty</ButtonLink>
        <ButtonLink href={siteConfig.storefronts.MOMENTS.basePath} variant="secondary">
          Discover Moments
        </ButtonLink>
      </div>
    </div>
  );
}
