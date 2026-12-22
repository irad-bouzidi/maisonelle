import { ContentPage } from "@/components/content/ContentPage";
import { PolicyLinks } from "@/components/content/PolicyLinks";
import { privacyContent as content } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${content.title} | Maisonelle`,
  description: content.description,
  path: "/privacy",
});

export default function Page() {
  return (
    <ContentPage
      title={content.title}
      intro={content.intro}
      path="/privacy"
      lastUpdated={content.lastUpdated}
      sections={content.sections}
      aside={<PolicyLinks current="/privacy" />}
    />
  );
}
