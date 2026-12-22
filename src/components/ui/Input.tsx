import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldClasses } from "./fieldStyles";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClasses, "h-11", className)} {...props} />;
}
