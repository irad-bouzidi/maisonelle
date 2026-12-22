import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryPath } from "@/lib/urls";
import type { Category } from "@/types/product";

/** Category / occasion tiles, shared by both storefront homepages. */
export function CategoryTiles({
  categories,
  eyebrow,
  title,
  id,
}: {
  categories: Category[];
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <section aria-labelledby={id} className="py-section-sm sm:py-section">
      <Container size="wide">
        <SectionHeading eyebrow={eyebrow} title={<span id={id}>{title}</span>} />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={categoryPath(c.businessType, c.slug)} className="group block">
                <div className="overflow-hidden rounded-card bg-surface">
                  {c.image && (
                    <Image
                      src={c.image.src}
                      alt=""
                      width={c.image.width}
                      height={c.image.height}
                      sizes="(min-width: 1280px) 14vw, (min-width: 640px) 30vw, 46vw"
                      className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <span className="mt-3 block font-display text-lg group-hover:text-primary">
                  {c.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
