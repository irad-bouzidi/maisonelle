import Link from "next/link";

const links = [
  { href: "/shipping", label: "Shipping & delivery" },
  { href: "/returns", label: "Returns & exchanges" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact us" },
];

/** Cross-links between help pages (excluding the current one). */
export function PolicyLinks({ current }: { current: string }) {
  return (
    <nav aria-label="More help" className="rounded-card border border-border bg-surface p-6">
      <p className="mb-3 text-eyebrow text-text-muted">More help</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links
          .filter((l) => l.href !== current)
          .map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="underline underline-offset-4 hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
