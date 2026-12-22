import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Container({
  className,
  size = "default",
  ...props
}: ComponentProps<"div"> & { size?: "default" | "narrow" | "wide" }) {
  const max = { narrow: "max-w-3xl", default: "max-w-7xl", wide: "max-w-[90rem]" }[size];
  return <div className={cn("mx-auto w-full px-5 sm:px-8", max, className)} {...props} />;
}
