"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { siteConfig } from "@/config/site";
import { loadCatalogIndex } from "@/lib/catalogClient";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { MIN_QUERY_LENGTH, searchCatalog } from "@/lib/search";
import { brandPath, categoryPath, productPath } from "@/lib/urls";
import { useUiStore } from "@/store/uiStore";
import type { CatalogIndex } from "@/types/catalog";

interface Option {
  id: string;
  href: string;
  label: string;
  meta?: string;
  image?: string;
}

interface Group {
  title: string;
  options: Option[];
}

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

/**
 * Site-wide search across both storefronts, as a modal dialog (no extra route).
 * Opens from the header icon, "/" or Ctrl/⌘+K. Combobox + listbox keyboard model.
 */
export function SearchOverlay() {
  const open = useUiStore((s) => s.searchOpen);
  const openSearch = useUiStore((s) => s.openSearch);
  const closeSearch = useUiStore((s) => s.closeSearch);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const listboxId = useId();
  const [index, setIndex] = useState<CatalogIndex | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const debounced = useDebounced(query, 200);

  // Global shortcuts.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        openSearch();
      } else if (e.key === "/" && !isTypingTarget(e.target) && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  // Sync the store with the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
      loadCatalogIndex()
        .then((data) => {
          setIndex(data);
          setFailed(false);
        })
        .catch(() => setFailed(true));
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Close on route change.
  useEffect(() => {
    closeSearch();
  }, [pathname, closeSearch]);

  const results = useMemo(
    () => (index ? searchCatalog(index, debounced) : null),
    [index, debounced],
  );

  const groups: Group[] = useMemo(() => {
    if (!index) return [];
    if (!results || debounced.trim().length < MIN_QUERY_LENGTH) {
      // Suggestions: popular categories from both storefronts.
      const pick = (bt: "BEAUTY" | "MOMENTS") =>
        index.categories.filter((c) => c.businessType === bt).slice(0, 4);
      return [
        {
          title: `Popular in ${siteConfig.storefronts.BEAUTY.name}`,
          options: pick("BEAUTY").map((c) => ({
            id: `s-b-${c.slug}`,
            href: categoryPath("BEAUTY", c.slug),
            label: c.name,
          })),
        },
        {
          title: `Popular in ${siteConfig.storefronts.MOMENTS.name}`,
          options: pick("MOMENTS").map((c) => ({
            id: `s-m-${c.slug}`,
            href: categoryPath("MOMENTS", c.slug),
            label: c.name,
          })),
        },
      ];
    }
    const productOption = (p: (typeof results.beauty)[number]): Option => ({
      id: `p-${p.id}`,
      href: productPath(p),
      label: p.name,
      meta: [p.brand, formatPrice(p.price)].filter(Boolean).join(" · "),
      image: p.image,
    });
    return [
      { title: siteConfig.storefronts.BEAUTY.name, options: results.beauty.map(productOption) },
      { title: siteConfig.storefronts.MOMENTS.name, options: results.moments.map(productOption) },
      {
        title: "Categories & occasions",
        options: results.categories.map((c) => ({
          id: `c-${c.businessType}-${c.slug}`,
          href: categoryPath(c.businessType, c.slug),
          label: c.name,
          meta: siteConfig.storefronts[c.businessType].name,
        })),
      },
      {
        title: "Brands",
        options: results.brands.map((b) => ({
          id: `b-${b.slug}`,
          href: brandPath(b.slug),
          label: b.name,
          meta: siteConfig.storefronts.BEAUTY.name,
        })),
      },
    ].filter((g) => g.options.length > 0);
  }, [index, results, debounced]);

  const flat = groups.flatMap((g) => g.options);
  const searching = debounced.trim().length >= MIN_QUERY_LENGTH;
  const noResults = searching && results?.total === 0;
  const activeOption = active >= 0 ? flat[active] : undefined;

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (flat.length ? (i + 1) % flat.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (flat.length ? (i <= 0 ? flat.length - 1 : i - 1) : -1));
    } else if (e.key === "Enter" && activeOption) {
      e.preventDefault();
      router.push(activeOption.href);
      closeSearch();
    }
  };

  let optionIndex = -1;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${listboxId}-title`}
      onClose={() => {
        closeSearch();
        setActive(-1);
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeSearch();
      }}
      onKeyDown={(e) => {
        // Handle Esc explicitly: Chrome may ignore the native close request
        // for a dialog reopened right after a programmatic close.
        if (e.key === "Escape") {
          e.preventDefault();
          closeSearch();
        }
      }}
      className="mx-auto mt-[8vh] max-h-[80vh] w-[min(42rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl bg-bg p-0 text-text shadow-2xl backdrop:bg-text/40 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <h2 id={`${listboxId}-title`} className="sr-only">
        Search Maisonelle
      </h2>
      <div className="flex items-center gap-3 border-b border-border px-5">
        <Search className="size-5 shrink-0 text-text-muted" aria-hidden="true" />
        <label htmlFor={`${listboxId}-input`} className="sr-only">
          Search products, categories and brands
        </label>
        <input
          ref={inputRef}
          id={`${listboxId}-input`}
          type="search"
          role="combobox"
          aria-expanded={flat.length > 0}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOption ? `${listboxId}-${activeOption.id}` : undefined}
          autoComplete="off"
          placeholder="Search serums, engagement gifts, brands…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
          }}
          onKeyDown={onInputKey}
          className="h-16 flex-1 bg-transparent text-base outline-none placeholder:text-text-muted/70 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          onClick={closeSearch}
          aria-label="Close search"
          className="rounded-full p-2 text-text-muted hover:bg-surface"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto px-3 py-4">
        <p className="sr-only" role="status" aria-live="polite">
          {searching && results ? `${results.total} results` : ""}
        </p>
        {failed && (
          <p className="px-3 py-6 text-sm text-text-muted">
            Search is unavailable right now. Please try again.
          </p>
        )}
        {!index && !failed && <p className="px-3 py-6 text-sm text-text-muted">Loading…</p>}
        {noResults && (
          <p className="px-3 pt-2 pb-4 text-sm text-text-muted">
            No results for “{debounced}”. Try another word, or browse:
          </p>
        )}
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Search results"
          className="flex flex-col gap-4"
        >
          {(noResults && index
            ? [
                {
                  title: "Browse",
                  options: [
                    {
                      id: "x-b",
                      href: siteConfig.storefronts.BEAUTY.basePath,
                      label: siteConfig.storefronts.BEAUTY.name,
                    },
                    {
                      id: "x-m",
                      href: siteConfig.storefronts.MOMENTS.basePath,
                      label: siteConfig.storefronts.MOMENTS.name,
                    },
                  ],
                },
              ]
            : groups
          ).map((group) => (
            <li key={group.title} role="presentation">
              <p
                className="px-3 pb-2 text-eyebrow text-[0.65rem] text-text-muted"
                aria-hidden="true"
              >
                {group.title}
              </p>
              <ul role="group" aria-label={group.title}>
                {group.options.map((option) => {
                  optionIndex += 1;
                  const isActive = optionIndex === active;
                  return (
                    <li
                      key={option.id}
                      id={`${listboxId}-${option.id}`}
                      role="option"
                      aria-selected={isActive}
                    >
                      <Link
                        href={option.href}
                        tabIndex={-1}
                        onClick={closeSearch}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                          isActive && "bg-surface",
                        )}
                      >
                        {option.image && (
                          <Image
                            src={option.image}
                            alt=""
                            width={48}
                            height={60}
                            sizes="48px"
                            className="aspect-[4/5] w-10 shrink-0 rounded object-cover"
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{option.label}</span>
                          {option.meta && (
                            <span className="block truncate text-xs text-text-muted">
                              {option.meta}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <p className="hidden border-t border-border px-5 py-2.5 text-xs text-text-muted sm:block">
        <kbd className="font-sans">↑</kbd> <kbd className="font-sans">↓</kbd> to navigate ·{" "}
        <kbd className="font-sans">Enter</kbd> to open · <kbd className="font-sans">Esc</kbd> to
        close
      </p>
    </dialog>
  );
}
