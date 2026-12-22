"use client";

import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { headerActions, isActivePath, mainNav } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";

/**
 * Mobile drawer built on the native <dialog>: showModal() makes the rest of the
 * page inert (focus stays inside) and Esc closes it.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const close = () => dialogRef.current?.close();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-full hover:bg-surface lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-bg p-0 text-text shadow-xl backdrop:bg-text/30 backdrop:backdrop-blur-[2px] open:flex open:flex-col"
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
          }
        }}
        onClick={(event) => {
          // Clicking the backdrop (the dialog element itself) closes the drawer.
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-surface"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-control px-3 py-3 font-display text-2xl transition-colors hover:bg-surface",
                      active ? "text-primary" : "text-text",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 border-t border-border pt-6">
            <Link
              href={headerActions.wishlist.href}
              onClick={close}
              className="flex items-center gap-3 rounded-control px-3 py-3 text-sm tracking-wider uppercase hover:bg-surface"
            >
              <Heart className="size-5" strokeWidth={1.5} aria-hidden="true" />
              {headerActions.wishlist.label}
            </Link>
          </div>
        </nav>
      </dialog>
    </>
  );
}
