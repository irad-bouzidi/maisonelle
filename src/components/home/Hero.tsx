import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <Container
        size="wide"
        className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24"
      >
        <div className="max-w-xl">
          <p className="mb-5 text-eyebrow text-accent">Maison of beauty & moments</p>
          <h1 className="text-display">
            Beauty for every day,
            <br />
            <em className="font-normal italic">gifts for every moment.</em>
          </h1>
          <p className="mt-6 text-body-lg text-text-muted">
            {siteConfig.name} brings together carefully chosen cosmetics and skincare with
            personalized, handmade creations for the moments you will always remember.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={siteConfig.storefronts.BEAUTY.basePath} size="lg">
              Shop Beauty
            </ButtonLink>
            <ButtonLink
              href={siteConfig.storefronts.MOMENTS.basePath}
              size="lg"
              variant="secondary"
            >
              Discover Moments
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4 lg:max-w-none">
          <Image
            src="/images/categories/skincare.webp"
            alt="Maisonelle Beauty skincare"
            width={800}
            height={1000}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="aspect-[4/5] h-auto w-full rounded-lg object-cover shadow-card"
          />
          <Image
            src="/images/categories/engagement.webp"
            alt="A personalized Maisonelle Moments keepsake"
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="mt-12 aspect-[4/5] h-auto w-full rounded-lg object-cover shadow-card"
          />
        </div>
      </Container>
    </section>
  );
}
