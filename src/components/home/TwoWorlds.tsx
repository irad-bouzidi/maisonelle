import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const worlds = [
  {
    theme: "beauty",
    name: siteConfig.storefronts.BEAUTY.name,
    href: siteConfig.storefronts.BEAUTY.basePath,
    pitch: "Cosmetics and skincare chosen for their quality, textures and visible results.",
    cta: "Shop Beauty",
    image: "/images/categories/sets.webp",
    alt: "A Maisonelle Beauty gift set",
  },
  {
    theme: "moments",
    name: siteConfig.storefronts.MOMENTS.name,
    href: siteConfig.storefronts.MOMENTS.basePath,
    pitch: "Personalized gifts and handmade creations for engagements, weddings, births and more.",
    cta: "Discover Moments",
    image: "/images/categories/wedding.webp",
    alt: "Handmade Maisonelle Moments wedding favours",
  },
] as const;

/** Two side-by-side panels, each in its storefront's own colours. */
export function TwoWorlds() {
  return (
    <section className="py-section-sm sm:py-section" aria-labelledby="worlds-heading">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="One house, two worlds"
          title={<span id="worlds-heading">Choose your Maisonelle</span>}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {worlds.map((w) => (
            <Link
              key={w.theme}
              href={w.href}
              data-theme={w.theme}
              className="group grid overflow-hidden rounded-card border border-border bg-surface! sm:grid-cols-[1fr_0.8fr]"
            >
              <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
                <div>
                  <h3 className="text-h2">{w.name}</h3>
                  <p className="mt-3 text-text-muted">{w.pitch}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wider text-primary uppercase">
                  {w.cta}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <Image
                src={w.image}
                alt={w.alt}
                width={800}
                height={1000}
                sizes="(min-width: 768px) 20vw, 100vw"
                className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
