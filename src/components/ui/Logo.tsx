import Link from "next/link";
import { cn } from "@/lib/cn";

/** Monogram mark: a fine "M" inside a circle. Shared by every section. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("size-7 shrink-0 sm:size-8", className)}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="20" cy="20" r="18.5" strokeWidth="1" />
      <path d="M11 27V13.5l9 11 9-11V27" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/** The main MAISONELLE logo (mark + wordmark). One logo for the whole site. */
export function Logo({
  className,
  href = "/",
  label,
}: {
  className?: string;
  href?: string | null;
  label?: string;
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5 text-text", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.1rem] tracking-[0.2em] uppercase sm:text-[1.35rem] sm:tracking-[0.28em]">
          Maisonelle
        </span>
        {label && <span className="mt-1 text-eyebrow text-[0.6rem] text-text-muted">{label}</span>}
      </span>
    </span>
  );
  if (href === null) return content;
  return (
    <Link href={href} aria-label="Maisonelle — home" className="rounded-sm">
      {content}
    </Link>
  );
}
