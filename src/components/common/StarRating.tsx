import { Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { compactCount } from "@/lib/format";

/**
 * Rating row for product cards. The stars are decorative - the accessible
 * value lives in the text so screen readers read "4.5 out of 5" rather than
 * counting icons.
 */
export function StarRating({
  rating,
  reviews,
  className,
  compact = false,
}: {
  rating: number;
  reviews: number;
  className?: string;
  compact?: boolean;
}) {
  const rounded = Math.round(rating);

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex items-center gap-px" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <Star
            key={step}
            className={cn(
              compact ? "h-3 w-3" : "h-3.5 w-3.5",
              step <= rounded ? "fill-spark text-spark" : "fill-transparent text-border",
            )}
            strokeWidth={2}
          />
        ))}
      </span>
      <span
        className={cn("tabular text-muted-foreground", compact ? "text-[0.6875rem]" : "text-xs")}
      >
        {rating.toFixed(1)}
        <span className="sr-only"> out of 5, </span>
        <span aria-hidden="true"> </span>({compactCount(reviews)})
        <span className="sr-only"> reviews</span>
      </span>
    </span>
  );
}
