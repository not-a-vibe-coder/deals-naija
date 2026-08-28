import { cn } from "@/lib/utils";

/**
 * The NaijaDeals identity.
 *
 * The mark is the supplied brand artwork (`/naijadeals-mark.png`, acid on
 * transparent) rather than a redrawn approximation, so what ships is exactly
 * the logo that was signed off. It is decorative in every lockup - the
 * wordmark or an adjacent label carries the accessible name - so it renders
 * with an empty alt unless a `title` is passed.
 *
 * On acid panels the same artwork is knocked back to black with a brightness
 * filter, which is how a flat one-colour mark stays visible on its own colour.
 */

const MARK_SRC = "/naijadeals-mark.png";

type MarkProps = {
  className?: string;
  /** Boxes the mark on a black tile with an acid hairline, for heavy lockups. */
  plate?: boolean;
  title?: string;
};

export function NaijaMark({ className, plate = false, title }: MarkProps) {
  const img = (
    <img
      src={MARK_SRC}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      draggable={false}
      className={plate ? "h-[62%] w-auto object-contain" : cn("block w-auto", className)}
    />
  );

  if (!plate) return img;

  return (
    <span
      className={cn(
        "border-forest grid shrink-0 place-items-center rounded-sm border bg-[#0A0A0A]",
        className,
      )}
    >
      {img}
    </span>
  );
}

type WordmarkProps = {
  className?: string;
  /** Kept for call sites; the wordmark reads the same on every dark surface. */
  onDark?: boolean;
};

/** One weight, one colour, mixed case - the wordmark never splits in two. */
export function NaijaWordmark({ className }: WordmarkProps) {
  return (
    <span
      className={cn(
        "font-display text-ink text-[1.25rem] leading-none tracking-[-0.02em]",
        className,
      )}
    >
      NaijaDeals
    </span>
  );
}

type LogoProps = {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  onDark?: boolean;
  plate?: boolean;
  /** The hairline rule between mark and wordmark, as in the brand lockup. */
  divider?: boolean;
};

/** Horizontal lockup: mark, hairline rule, wordmark. */
export function NaijaLogo({
  className,
  markClassName,
  wordmarkClassName,
  plate = false,
  divider = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <NaijaMark plate={plate} className={cn("h-7 shrink-0", markClassName)} />
      {divider ? <span aria-hidden="true" className="h-6 w-px shrink-0 bg-[#3A3A3A]" /> : null}
      <NaijaWordmark className={wordmarkClassName} />
      <span className="sr-only">NaijaDeals home</span>
    </span>
  );
}

/**
 * The bare mark, reused as a watermark and a marker.
 *
 * `color` is kept for the existing call sites: anything other than the brand
 * acid renders the artwork in black, which is what an acid panel needs.
 */
export function Spark({
  className,
  color = "var(--forest)",
}: {
  className?: string;
  color?: string;
}) {
  const onAcid = color !== "var(--forest)";

  return (
    <img
      src={MARK_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("block w-auto object-contain", onAcid && "brightness-0", className)}
    />
  );
}
