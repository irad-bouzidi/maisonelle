/** Editable page content, kept separate from the ContentPage layout. */
export interface ContentSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface PageContent {
  title: string;
  /** SEO description (unique per page). */
  description: string;
  intro: string;
  /** ISO date, shown on legal pages. */
  lastUpdated?: string;
  sections: ContentSection[];
}

export interface FaqGroup {
  title: string;
  items: { question: string; answer: string }[];
}
