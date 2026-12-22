import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Placeholder quotes: replace with real customer reviews before launch.
const quotes = [
  { text: "The engraved box was even more beautiful than I imagined.", author: "Engagement gift" },
  {
    text: "My skincare and a birthday gift in one order, delivered together. So easy.",
    author: "Beauty & Moments",
  },
  {
    text: "Every detail was confirmed with me on WhatsApp before they started.",
    author: "Wedding favours",
  },
];

export function Testimonials() {
  return (
    <section
      data-theme="moments"
      className="py-section-sm sm:py-section"
      aria-labelledby="love-heading"
    >
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title={<span id="love-heading">Shared with love</span>}
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <li key={q.text} className="rounded-card bg-surface p-8 text-center">
              <blockquote className="font-display text-xl leading-snug italic">
                “{q.text}”
              </blockquote>
              <p className="mt-5 text-eyebrow text-[0.65rem] text-text-muted">{q.author}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
