import { ChevronDown } from "lucide-react";
import { ContentPage } from "@/components/content/ContentPage";
import { PolicyLinks } from "@/components/content/PolicyLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqDescription, faqGroups } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQ | Maisonelle",
  description: faqDescription,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <ContentPage
      title="Frequently asked questions"
      intro="Everything you need to know about ordering, personalization, delivery and returns. Can't find your answer? Message us on WhatsApp."
      path="/faq"
      aside={<PolicyLinks current="/faq" />}
    >
      <div className="flex flex-col gap-10">
        {faqGroups.map((group) => (
          <section key={group.title} aria-labelledby={`faq-${group.title}`}>
            <h2 id={`faq-${group.title}`} className="mb-3 text-h3">
              {group.title}
            </h2>
            <div className="border-t border-border">
              {group.items.map((item) => (
                <details key={item.question} className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown
                      className="size-4 shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((g) =>
            g.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          ),
        }}
      />
    </ContentPage>
  );
}
