import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";

export function StoryTeaser() {
  return (
    <section
      className="border-y border-border bg-surface py-section-sm sm:py-section"
      aria-labelledby="story-heading"
    >
      <Container size="narrow" className="flex flex-col items-center text-center">
        <LogoMark className="size-12 text-accent" />
        <h2 id="story-heading" className="mt-6 text-h2">
          A house built on care, detail and meaning
        </h2>
        <p className="mt-5 text-body-lg text-text-muted">
          Maisonelle began with a simple idea: the products we use every day and the gifts we offer
          on the days that matter deserve the same attention. We select beauty we trust, and we
          handcraft each personalized creation as if it were for our own family.
        </p>
        <ButtonLink href="/about" variant="secondary" className="mt-8">
          Read our story
        </ButtonLink>
      </Container>
    </section>
  );
}
