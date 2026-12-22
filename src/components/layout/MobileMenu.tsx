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
        className="hover:bg-surface inline-flex size-10 items-center justify-center rounded-full lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="bg-bg text-text backdrop:bg-text/30 m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none p-0 shadow-xl backdrop:backdrop-blur-[2px] open:flex open:flex-col"
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          // Clicking the backdrop (the dialog element itself) closes the drawer.
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="border-border flex items-center justify-between border-b px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="hover:bg-surface inline-flex size-10 items-center justify-center rounded-full"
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
                      "rounded-control font-display hover:bg-surface block px-3 py-3 text-2xl transition-colors",
                      active ? "text-primary" : "text-text",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="border-border mt-6 border-t pt-6">
            <Link
              href={headerActions.wishlist.href}
              onClick={close}
              className="rounded-control hover:bg-surface flex items-center gap-3 px-3 py-3 text-sm tracking-wider uppercase"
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
