import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { AppLink } from "@/components/common/AppLink";

/**
 * One heading treatment for every catalogue module. Modules differ in layout,
 * not in how their title, subtitle and action are typeset - that consistency is
 * what stops a long homepage reading as a pile of unrelated widgets.
 */
export function SectionHeading({
  title,
  subtitle,
  action,
  marker,
  onDark = false,
  className,
  id,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; to: string; search?: Record<string, unknown> };
  /** Small badge or icon shown before the title, e.g. a HOT chip or 18+ marker. */
  marker?: ReactNode;
  onDark?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-2", className)}>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          {marker}
          <h2
            id={id}
            className={cn(
              "font-display text-xl tracking-[-0.02em] uppercase sm:text-2xl",
              onDark ? "text-ink" : "text-ink",
            )}
          >
            {title}
          </h2>
        </div>
        {subtitle ? (
          <p className={cn("mt-1 text-sm", onDark ? "text-ink/70" : "text-muted-foreground")}>
            {subtitle}
          </p>
        ) : null}
      </div>

      {action ? (
        <AppLink
          to={action.to}
          search={action.search}
          className={cn(
            "group inline-flex shrink-0 items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-semibold transition-colors",
            onDark ? "text-spark hover:bg-[#161616]" : "text-forest hover:bg-forest-tint",
          )}
        >
          {action.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </AppLink>
      ) : null}
    </div>
  );
}

/** The yellow HOT / deal chip. Yellow is reserved for these moments. */
export function DealChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-semibold inline-flex items-center gap-1 rounded-sm bg-spark px-2.5 py-1 text-[0.6875rem] tracking-[0.12em] text-cream uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
