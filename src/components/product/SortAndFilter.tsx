"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select } from "@/components/ui/Select";
import { SORT_OPTIONS, type SortValue, parseSort } from "./sorting";

function SortSelect({
  value,
  onChange,
  disabled,
}: {
  value: SortValue;
  onChange?: (v: SortValue) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort-products" className="text-sm whitespace-nowrap text-text-muted">
        Sort by
      </label>
      <Select
        id="sort-products"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(parseSort(e.target.value))}
        className="h-10 min-w-48"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
    </div>
  );
}

/** Sort control kept in the URL (`?sort=`), so sorted listings are shareable. */
export function SortAndFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const sort = parseSort(params.get("sort"));

  return (
    <SortSelect
      value={sort}
      onChange={(value) => {
        const next = new URLSearchParams(params.toString());
        if (value === "featured") next.delete("sort");
        else next.set("sort", value);
        const query = next.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      }}
    />
  );
}

/** Static placeholder rendered during prerender, before search params are known. */
export function SortAndFilterFallback() {
  return <SortSelect value="featured" disabled />;
}
