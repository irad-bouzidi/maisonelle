import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "primary" | "accent" | "outline" | "muted";

const variants: Record<BadgeVariant, string> = {
  primary: "bg-primary text-primary-contrast",
  accent: "bg-accent-soft text-text",
  outline: "border border-border text-text",
  muted: "bg-surface text-text-muted",
};

export function Badge({
  variant = "accent",
  className,
  ...props
}: ComponentProps<"span"> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-control px-2.5 py-0.5 text-[0.6875rem] font-medium tracking-wider uppercase",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
