import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Price({
  amount,
  compareAt,
  className,
  size = "md",
}: {
  amount: number;
  compareAt?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const onSale = compareAt !== undefined && compareAt > amount;
  const text = { sm: "text-sm", md: "text-base", lg: "text-2xl" }[size];
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("font-medium text-text", text)}>
        {onSale && <span className="sr-only">Sale price: </span>}
        {formatPrice(amount)}
      </span>
      {onSale && (
        <s className="text-sm text-text-muted">
          <span className="sr-only">Original price: </span>
          {formatPrice(compareAt)}
        </s>
      )}
    </span>
  );
}
