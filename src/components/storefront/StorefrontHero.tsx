import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export function StorefrontHero({
  eyebrow,
  title,
  text,
  cta,
  image,
  titleClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  cta: { label: string; href: string };
  image: { src: string; alt: string };
  titleClassName?: string;
}) {
  return (
    <section className="border-b border-border">
      <Container
        size="wide"
        className="grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.1fr_1fr]"
      >
        <div className="max-w-xl">
          <p className="mb-4 text-eyebrow text-primary">{eyebrow}</p>
          <h1 className={cn("text-display", titleClassName)}>{title}</h1>
          <p className="mt-5 text-body-lg text-text-muted">{text}</p>
          <ButtonLink href={cta.href} size="lg" className="mt-8">
            {cta.label}
          </ButtonLink>
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={800}
          height={1000}
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="mx-auto aspect-[4/5] h-auto w-full max-w-md rounded-card object-cover shadow-card md:max-h-[34rem] md:w-auto"
        />
      </Container>
    </section>
  );
}
