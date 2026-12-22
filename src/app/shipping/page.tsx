import { ContentPage } from "@/components/content/ContentPage";
import { PolicyLinks } from "@/components/content/PolicyLinks";
import { shippingContent as content } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${content.title} | Maisonelle`,
  description: content.description,
  path: "/shipping",
});

export default function Page() {
  return (
    <ContentPage
      title={content.title}
      intro={content.intro}
      path="/shipping"
      lastUpdated={content.lastUpdated}
      sections={content.sections}
      aside={<PolicyLinks current="/shipping" />}
    />
  );
}
