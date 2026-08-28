import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The NaijaDeals frame card.
 *
 * A hairline outline with the bottom-right corner chamfered away, so the label
 * sits in the carved-out shelf rather than inside a filled box. There is no
 * background and no radius on the card itself - the outline is the card. On
 * hover a second outline in acid sits exactly on top of the first, and the
 * media plate wipes open behind the artwork.
 *
 * Callers own the media; this component owns the frame, the shelf and the
 * hover states, so every grid on the site reads as the same object.
 */

/** Rounded rectangle with a chamfer taken out of the bottom-right corner. */
const FRAME_PATH =
  "M8 1H392A7 7 0 0 1 399 8V350A7 7 0 0 1 392 357H259A22 22 0 0 0 242 365L226 385A21 21 0 0 1 209 393H8A7 7 0 0 1 1 386V8A7 7 0 0 1 8 1Z";

export function CardFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      <path
        d={FRAME_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        className="text-[#333333]"
      />
      <path
        d={FRAME_PATH}
        fill="none"
        stroke="#D4FF2E"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        className="opacity-0 transition-opacity duration-150 ease-linear group-hover:opacity-100 group-focus-within:opacity-100"
      />
    </svg>
  );
}

export function FrameCard({
  children,
  label,
  className,
  mediaClassName,
  reveal = true,
}: {
  /** The media plate: artwork, illustration or icon. */
  children: ReactNode;
  /** Sits in the carved bottom-right shelf, right-aligned. */
  label?: ReactNode;
  className?: string;
  mediaClassName?: string;
  /** The acid halftone plate that wipes open behind the media on hover. */
  reveal?: boolean;
}) {
  return (
    <div className={cn("relative", className)}>
      {reveal ? (
        <span
          aria-hidden="true"
          className="nd-card-reveal spark-field nd-frame-clip pointer-events-none absolute inset-0 opacity-[0.18]"
        />
      ) : null}

      <div
        className={cn(
          "nd-frame-clip relative flex h-full w-full items-center justify-center",
          mediaClassName,
        )}
      >
        {children}
      </div>

      {/* Drawn last so the outline sits on top of the media it frames. */}
      <CardFrame />

      {label ? (
        <div className="absolute right-1 bottom-0 flex h-9 items-center justify-end gap-2">
          <span
            aria-hidden="true"
            className="bg-border h-[2px] w-4 transition-colors duration-150 ease-linear group-hover:bg-[#D4FF2E]"
          />
          {label}
        </div>
      ) : null}
    </div>
  );
}
