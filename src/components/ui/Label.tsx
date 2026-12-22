import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Label({
  className,
  required,
  children,
  ...props
}: ComponentProps<"label"> & { required?: boolean }) {
  return (
    <label className={cn("mb-1.5 block text-sm font-medium text-text", className)} {...props}>
      {children}
      {required && (
        <span className="ml-0.5 text-primary" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
