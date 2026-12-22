import { ContentPage } from "@/components/content/ContentPage";
import { PolicyLinks } from "@/components/content/PolicyLinks";
import { returnsContent as content } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${content.title} | Maisonelle`,
  description: content.description,
  path: "/returns",
});

export default function Page() {
  return (
    <ContentPage
      title={content.title}
      intro={content.intro}
      path="/returns"
      lastUpdated={content.lastUpdated}
      sections={content.sections}
      aside={<PolicyLinks current="/returns" />}
    />
  );
}
