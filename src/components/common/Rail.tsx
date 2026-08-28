import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Horizontal product rail.
 *
 * Scroll is native (touch drag, wheel, keyboard) so it works with no JS on the
 * critical path; the arrow buttons are a desktop convenience layered on top and
 * hide themselves when there is nothing to scroll to.
 */
export function Rail({
  children,
  label,
  className,
  contentClassName,
}: {
  children: ReactNode;
  /** Names the scroll region for screen readers, e.g. "Flash deals products". */
  label: string;
  className?: string;
  contentClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    sync();
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [sync]);

  const nudge = (direction: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.round(el.clientWidth * 0.82), behavior: "smooth" });
  };

  const hasOverflow = !(atStart && atEnd);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={ref}
        onScroll={sync}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn("rail rail-bleed gap-3 pb-2 sm:gap-4", contentClassName)}
      >
        {children}
      </div>

      {hasOverflow ? (
        <div className="pointer-events-none absolute inset-y-0 -left-2 -right-2 hidden items-center justify-between md:flex">
          <RailButton
            direction="left"
            disabled={atStart}
            onClick={() => nudge(-1)}
            label={`Scroll ${label} left`}
          />
          <RailButton
            direction="right"
            disabled={atEnd}
            onClick={() => nudge(1)}
            label={`Scroll ${label} right`}
          />
        </div>
      ) : null}
    </div>
  );
}

function RailButton({
  direction,
  disabled,
  onClick,
  label,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
  label: string;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "pointer-events-auto grid h-10 w-10 place-items-center rounded-sm border border-border bg-card text-ink transition",
        "hover:border-forest hover:text-forest",
        disabled && "pointer-events-none opacity-0",
      )}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
