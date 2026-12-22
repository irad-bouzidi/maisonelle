import { ClipboardList, MessageCircle, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: ShoppingBag,
    title: "Add to cart",
    text: "Mix beauty favourites and personalized gifts in one shared cart.",
  },
  {
    icon: ClipboardList,
    title: "Fill in your details",
    text: "Tell us where to deliver and when you need it. No account needed.",
  },
  {
    icon: MessageCircle,
    title: "Confirm on WhatsApp",
    text: "Your order is ready to send in one message. We confirm everything with you.",
  },
];

export function HowOrderingWorks() {
  return (
    <section className="py-section-sm sm:py-section" aria-labelledby="how-heading">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Simple & personal"
          title={<span id="how-heading">How ordering works</span>}
        />
        <ol className="grid gap-10 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col items-center text-center">
              <span className="relative flex size-16 items-center justify-center rounded-full border border-border bg-surface">
                <step.icon className="size-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs text-primary-contrast">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-h3">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
