import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldClasses } from "./fieldStyles";

export function Textarea({ className, rows = 4, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      rows={rows}
      className={cn(fieldClasses, "resize-y rounded-box", className)}
      {...props}
    />
  );
}
