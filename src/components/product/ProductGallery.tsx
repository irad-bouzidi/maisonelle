"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/cn";
import type { ProductImage } from "@/types/product";

/**
 * Main image + thumbnails with hover zoom on desktop; a swipeable,
 * scroll-snapping track on mobile.
 */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const current = images[active] ?? images[0];

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setZoom({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  if (!current) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Mobile: swipe */}
      <div className="lg:hidden">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto rounded-card [&::-webkit-scrollbar]:hidden"
          onScroll={(e) =>
            setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
          }
          aria-label={`${name} images`}
          role="region"
        >
          {images.map((image, i) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              preload={i === 0}
              className="aspect-[4/5] h-auto w-full shrink-0 snap-center bg-surface object-cover"
            />
          ))}
        </div>
        {images.length > 1 && (
          <div className="mt-2 flex justify-center gap-1">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={slide === i}
                className="flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    slide === i ? "w-6 bg-primary" : "w-1.5 bg-border",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop: main image with hover zoom + thumbnails */}
      <div className="hidden lg:flex lg:flex-row-reverse lg:gap-4">
        <div
          className="relative flex-1 cursor-zoom-in overflow-hidden rounded-card bg-surface"
          onMouseMove={onMove}
          onMouseLeave={() => setZoom(null)}
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(min-width: 1280px) 40vw, 50vw"
            className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-200 ease-out"
            style={
              zoom
                ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` }
                : undefined
            }
          />
        </div>
        {images.length > 1 && (
          <ul className="flex w-20 flex-col gap-3" aria-label="Choose image">
            {images.map((image, i) => (
              <li key={image.src}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}: ${image.alt}`}
                  aria-current={active === i}
                  className={cn(
                    "block overflow-hidden rounded-box border-2 transition-colors",
                    active === i ? "border-primary" : "border-transparent hover:border-border",
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    width={160}
                    height={200}
                    sizes="80px"
                    className="aspect-[4/5] h-auto w-full bg-surface object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
