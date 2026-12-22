import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/product/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import type { ContentSection } from "@/content/types";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Shared layout for informational and legal pages. */
export function ContentPage({
  title,
  intro,
  path,
  lastUpdated,
  sections = [],
  children,
  aside,
}: {
  title: string;
  intro: string;
  path: string;
  lastUpdated?: string;
  sections?: ContentSection[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Container size="narrow" className="py-10 sm:py-14">
      <Breadcrumbs items={[{ label: title, href: path }]} className="mb-8" />
      <header className="mb-10">
        <h1 className="text-h1">{title}</h1>
        <p className="mt-4 text-body-lg text-text-muted">{intro}</p>
        {lastUpdated && (
          <p className="mt-3 text-xs text-text-muted">
            Last updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
          </p>
        )}
      </header>
      {sections.length > 0 && (
        <div className="prose max-w-none prose-neutral prose-headings:font-display prose-headings:font-medium prose-h2:text-h3 prose-p:text-text-muted prose-a:text-primary prose-li:text-text-muted">
          {sections.map((section, i) => (
            <section key={section.heading ?? i}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
      {children}
      {aside && <div className="mt-12">{aside}</div>}
    </Container>
  );
}
