import { Link } from "@tanstack/react-router";
import { Plus, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { naira } from "@/lib/format";
import { discountPercent, type Product } from "@/data/catalog";
import { ProductArt } from "@/components/product/ProductArt";
import { StarRating } from "@/components/common/StarRating";
import { FrameCard } from "@/components/common/FrameCard";
import { useCart } from "@/lib/cart-store";

/**
 * Product cards.
 *
 * One frame card with three compositions so rails, grids, compact lists and
 * feature slots share the same outline, price hierarchy and add-to-cart
 * behaviour. The price lives in the carved bottom-right shelf of the frame, in
 * acid, the way the frame card is used everywhere else on the site. The whole
 * card is clickable via a stretched link on the title; the add button sits
 * above it so it stays a separate, real <button>.
 */

function AddButton({
  product,
  className,
  full = false,
}: {
  product: Product;
  className?: string;
  full?: boolean;
}) {
  const { add, quantityOf, hydrated } = useCart();
  const inCart = hydrated ? quantityOf(product.id) : 0;

  return (
    <button
      type="button"
      onClick={() => add(product.id)}
      aria-label={`Add ${product.name} to cart`}
      className={cn(
        "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-sm text-sm font-semibold",
        "transition-all duration-150 ease-linear",
        "border-forest text-forest border hover:bg-forest hover:text-cream hover:translate-y-[-2px]",
        full ? "h-10 w-full px-4" : "h-9 px-3.5",
        className,
      )}
    >
      <Plus className="h-4 w-4" strokeWidth={2.5} />
      <span>{inCart > 0 ? `In cart (${inCart})` : "Add"}</span>
    </button>
  );
}

/** The acid figure that sits in the frame shelf. */
function ShelfPrice({ product, size = "md" }: { product: Product; size?: "md" | "lg" }) {
  return (
    <span
      className={cn(
        "tabular font-display text-forest tracking-[-0.02em]",
        size === "lg" ? "text-lg" : "text-base",
      )}
    >
      {naira(product.price)}
    </span>
  );
}

/** Was-price and discount, shown under the title rather than in the shelf. */
function PriceMeta({ product, className }: { product: Product; className?: string }) {
  const off = discountPercent(product);
  if (!product.wasPrice && !off) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      {product.wasPrice ? (
        <span className="tabular text-muted-foreground text-xs line-through">
          {naira(product.wasPrice)}
        </span>
      ) : null}
      {off ? (
        <span className="tabular bg-spark text-cream rounded-sm px-1.5 py-0.5 text-[0.6875rem] font-extrabold">
          -{off}%
        </span>
      ) : null}
    </div>
  );
}

function ProductPlate({
  product,
  className,
  mediaClassName,
  label,
  reveal = true,
}: {
  product: Product;
  className?: string;
  mediaClassName?: string;
  label?: React.ReactNode;
  reveal?: boolean;
}) {
  return (
    <FrameCard
      className={cn("aspect-square", className)}
      mediaClassName={mediaClassName}
      label={label}
      reveal={reveal}
    >
      <div className="relative h-full w-full">
        <ProductArt art={product.art} category={product.category} />
        {product.ageRestricted ? (
          <span className="border-border text-ink absolute top-0 right-0 rounded-sm border px-1.5 py-0.5 text-[0.6875rem] font-extrabold">
            18+
          </span>
        ) : null}
      </div>
    </FrameCard>
  );
}

export interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
  className?: string;
}

export function ProductCard({ product, variant = "default", className }: ProductCardProps) {
  if (variant === "compact") return <CompactCard product={product} className={className} />;
  if (variant === "featured") return <FeaturedCard product={product} className={className} />;

  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <ProductPlate product={product} label={<ShelfPrice product={product} />} />

      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <h3 className="clamp-2 text-ink text-sm leading-snug font-medium">
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>

        <p className="clamp-1 text-muted-foreground text-xs">{product.vendor}</p>
        <PriceMeta product={product} />

        <div className="mt-auto space-y-2 pt-2">
          <StarRating rating={product.rating} reviews={product.reviews} compact />
          <AddButton product={product} full />
        </div>
      </div>
    </article>
  );
}

function CompactCard({ product, className }: { product: Product; className?: string }) {
  return (
    <article
      className={cn(
        "group border-border relative flex items-center gap-4 border border-transparent p-2",
        "hover:border-border transition-colors duration-150 ease-linear",
        className,
      )}
    >
      <ProductPlate
        product={product}
        className="h-20 w-20 shrink-0"
        mediaClassName="p-2.5"
        reveal={false}
      />
      <div className="min-w-0 flex-1">
        <h3 className="clamp-2 text-ink text-sm leading-snug font-medium">
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>
        <p className="tabular font-display text-forest mt-1.5 text-sm">{naira(product.price)}</p>
        <StarRating rating={product.rating} reviews={product.reviews} compact className="mt-1" />
      </div>
      <AddButton product={product} className="shrink-0 self-center" />
    </article>
  );
}

function FeaturedCard({ product, className }: { product: Product; className?: string }) {
  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <ProductPlate product={product} label={<ShelfPrice product={product} size="lg" />} />

      <div className="mt-5 flex flex-1 flex-col gap-2.5">
        <div className="text-forest flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{product.vendor}</span>
        </div>
        <h3 className="font-display text-ink text-lg leading-tight tracking-[-0.02em] uppercase">
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>
        <p className="clamp-2 text-muted-foreground text-sm">{product.summary}</p>
        <PriceMeta product={product} />
        <div className="mt-auto space-y-3 pt-2">
          <StarRating rating={product.rating} reviews={product.reviews} />
          <AddButton product={product} full />
        </div>
      </div>
    </article>
  );
}
