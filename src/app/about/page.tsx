import { ContentPage } from "@/components/content/ContentPage";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { aboutContent as content } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Story | Maisonelle",
  description: content.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage
      title={content.title}
      intro={content.intro}
      path="/about"
      sections={content.sections}
    >
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {(["BEAUTY", "MOMENTS"] as const).map((bt) => (
          <div
            key={bt}
            data-theme={bt === "BEAUTY" ? "beauty" : "moments"}
            className="flex flex-col items-start gap-4 rounded-card bg-surface! p-6"
          >
            <h2 className="text-h3">{siteConfig.storefronts[bt].name}</h2>
            <p className="text-sm text-text-muted">
              {bt === "BEAUTY"
                ? "Curated cosmetics and skincare for your everyday rituals."
                : "Personalized gifts and handmade creations for your special moments."}
            </p>
            <ButtonLink href={siteConfig.storefronts[bt].basePath} size="sm">
              {bt === "BEAUTY" ? "Shop Beauty" : "Discover Moments"}
            </ButtonLink>
          </div>
        ))}
      </div>
    </ContentPage>
  );
}
