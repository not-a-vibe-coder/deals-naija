import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShieldCheck, ShoppingCart, Trash2 } from "lucide-react";

import { naira } from "@/lib/format";
import { byTag, getProduct } from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";
import { ProductArt } from "@/components/product/ProductArt";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Rail } from "@/components/common/Rail";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Your cart — NaijaDeals" }] }),
});

/** Flat mock delivery. A real basket would price this per vendor and address. */
const DELIVERY_FEE = 2500;
const FREE_DELIVERY_FROM = 100000;

function CartPage() {
  const { lines, subtotal, remove, setQuantity, clear, hydrated, count } = useCart();

  const items = lines.flatMap((line) => {
    const product = getProduct(line.id);
    return product ? [{ line, product }] : [];
  });

  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Cart"
        title="Your cart"
        description={
          hydrated && count > 0
            ? `${count === 1 ? "1 item" : `${count} items`} held for you. Nothing is charged until checkout.`
            : "Items you add are saved on this device until you check out."
        }
      />

      <Container className="py-8 sm:py-10">
        {!hydrated || items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-start">
            <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
              {items.map(({ line, product }) => (
                <li key={line.id} className="flex gap-4 p-4">
                  <Link
                    to="/product/$id"
                    params={{ id: product.id }}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-lg"
                    aria-label={product.name}
                  >
                    <ProductArt art={product.art} category={product.category} />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to="/product/$id"
                      params={{ id: product.id }}
                      className="clamp-2 text-sm font-medium text-ink hover:text-forest"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">{product.vendor}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="inline-flex items-center rounded-sm border border-border">
                        <QtyButton
                          label={`Decrease quantity of ${product.name}`}
                          onClick={() => setQuantity(line.id, line.quantity - 1)}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </QtyButton>
                        <span className="tabular w-9 text-center text-sm font-semibold text-ink">
                          {line.quantity}
                        </span>
                        <QtyButton
                          label={`Increase quantity of ${product.name}`}
                          onClick={() => setQuantity(line.id, line.quantity + 1)}
                          disabled={line.quantity >= 20}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </QtyButton>
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="tabular shrink-0 text-sm font-extrabold text-ink">
                    {naira(product.price * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <aside className="rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-36">
              <h2 className="font-display text-lg text-ink">Order summary</h2>

              <dl className="mt-4 space-y-2.5 text-sm">
                <Row label="Subtotal" value={naira(subtotal)} />
                <Row
                  label="Delivery"
                  value={delivery === 0 ? "Free" : naira(delivery)}
                  hint={delivery === 0 ? undefined : `Free over ${naira(FREE_DELIVERY_FROM)}`}
                />
                <div className="border-t border-border pt-3">
                  <Row label="Total" value={naira(subtotal + delivery)} strong />
                </div>
              </dl>

              <button
                type="button"
                onClick={() => window.alert("Checkout is not wired up in this build.")}
                className="mt-5 h-12 w-full rounded-sm bg-forest text-sm font-bold text-cream transition hover:bg-forest-deep"
              >
                Proceed to checkout
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                Escrow protected &middot; Pay in Naira
              </p>

              <button
                type="button"
                onClick={clear}
                className="mt-4 w-full text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-ink"
              >
                Empty cart
              </button>
            </aside>
          </div>
        )}

        <section aria-labelledby="cart-suggestions" className="mt-14">
          <SectionHeading
            id="cart-suggestions"
            title="People also add"
            subtitle="Popular on NaijaShop"
            action={{ label: "See all", to: "/shop" }}
          />
          <Rail label="Suggested products" className="mt-6">
            {byTag("popular", 10).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                className="w-[10.5rem] sm:w-[12.5rem]"
              />
            ))}
          </Rail>
        </section>
      </Container>
    </SiteShell>
  );
}

function EmptyCart() {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-sm bg-forest-tint text-forest">
        <ShoppingCart className="h-6 w-6" />
      </span>
      <p className="mt-4 font-display text-xl text-ink">Your cart is empty</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        Add something from the marketplace and it will wait here until you are ready.
      </p>
      <Link
        to="/deals"
        className="mt-6 inline-flex h-11 items-center rounded-sm bg-forest px-6 text-sm font-bold text-cream transition hover:bg-forest-deep"
      >
        Shop deals
      </Link>
    </div>
  );
}

function QtyButton({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-sm text-ink transition hover:bg-muted disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Row({
  label,
  value,
  hint,
  strong = false,
}: {
  label: string;
  value: string;
  hint?: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className={strong ? "font-semibold text-ink" : "text-muted-foreground"}>
        {label}
        {hint ? <span className="ml-1 text-xs text-muted-foreground">({hint})</span> : null}
      </dt>
      <dd
        className={
          strong ? "tabular font-display text-xl text-ink" : "tabular font-medium text-ink"
        }
      >
        {value}
      </dd>
    </div>
  );
}
