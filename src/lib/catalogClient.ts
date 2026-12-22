"use client";

import type { CatalogIndex } from "@/types/catalog";

let pending: Promise<CatalogIndex> | null = null;

/** Fetches the static catalog index once per page load. */
export function loadCatalogIndex(): Promise<CatalogIndex> {
  if (!pending) {
    pending = fetch("/catalog-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Catalog index request failed (${res.status})`);
        return res.json() as Promise<CatalogIndex>;
      })
      .catch((error) => {
        pending = null;
        throw error;
      });
  }
  return pending;
}
