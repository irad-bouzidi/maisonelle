"use client";

import { useHydrated } from "@/lib/useHydrated";

/** Small count bubble. Rendered only after hydration to avoid SSR mismatches. */
export function CountBadge({ count }: { count: number }) {
  const hydrated = useHydrated();
  if (!hydrated || count <= 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute -top-1 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[0.625rem] leading-none font-semibold text-primary-contrast"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
