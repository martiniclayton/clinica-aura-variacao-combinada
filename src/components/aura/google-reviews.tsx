import { Star } from "lucide-react";

import { CLINIC } from "@/config/clinica";
import { cn } from "@/lib/utils";

export function Stars({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${CLINIC.reviewSummary.stars} de 5 estrelas`}
      className={cn("flex items-center gap-0.5 text-rating", className)}
    >
      {Array.from({ length: CLINIC.reviewSummary.stars }, (_, index) => (
        <Star key={index} className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

export function ReviewSummary() {
  return (
    <div
      data-testid="review-summary"
      className="flex flex-col gap-5 rounded-[20px] border border-border bg-background p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7 lg:shrink-0"
    >
      <div className="flex items-center gap-5">
        <span className="text-[clamp(2.75rem,2.2rem+2vw,3.75rem)] leading-none font-light tracking-tight text-foreground">
          {CLINIC.reviewSummary.rating.toFixed(1)}
        </span>
        <div className="flex flex-col gap-1.5">
          <Stars className="[&>svg]:size-5" />
          <span className="type-small flex items-center gap-2 text-muted-foreground">
            {CLINIC.reviewSummary.count} relatos ilustrativos
          </span>
        </div>
      </div>
      <span className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-foreground">
        Média ilustrativa
      </span>
    </div>
  );
}
