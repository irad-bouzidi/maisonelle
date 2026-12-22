import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Label({
  className,
  required,
  children,
  ...props
}: ComponentProps<"label"> & { required?: boolean }) {
  return (
    <label className={cn("text-text mb-1.5 block text-sm font-medium", className)} {...props}>
      {children}
      {required && (
        <span className="text-primary ml-0.5" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
