import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Minus, Plus, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";

import { naira } from "@/lib/format";
import {
  CATEGORY_LABEL,
  byCategory,
  discountPercent,
  getProduct,
  type Product,
} from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { Container, SiteShell } from "@/components/layout/SiteShell";
import { ProductArt } from "@/components/product/ProductArt";
import { ProductCard } from "@/components/product/ProductCard";
import { StarRating } from "@/components/common/StarRating";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Rail } from "@/components/common/Rail";
import { FrameCard } from "@/components/common/FrameCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — NaijaDeals` },
          { name: "description", content: loaderData.product.summary },
        ]
      : [],
  }),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);

  const off = discountPercent(product);
  const related = byCategory(product.category).filter((p) => p.id !== product.id);

  return (
    <SiteShell>
      <Container className="py-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-forest">
                Home
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <li>
              <Link to="/shop" className="hover:text-forest">
                Shop
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <li>
              <Link
                to="/shop"
                search={{ category: product.category }}
                className="hover:text-forest"
              >
                {CATEGORY_LABEL[product.category]}
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <li aria-current="page" className="clamp-1 max-w-[16rem] text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="spark-field pointer-events-none absolute -top-6 -left-6 h-28 w-28 opacity-[0.18]"
            />
            <FrameCard className="group relative aspect-square" reveal={false}>
              <ProductArt art={product.art} category={product.category} />
              {off ? (
                <span className="tabular bg-spark text-cream absolute top-4 left-4 rounded-sm px-2.5 py-1 text-sm font-extrabold">
                  -{off}%
                </span>
              ) : null}
            </FrameCard>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-forest uppercase">
              {product.vendor}
              {product.officialStore ? " · Official store" : ""}
            </p>
            <h1 className="mt-2 font-display text-3xl tracking-[-0.03em] text-ink sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3">
              <StarRating rating={product.rating} reviews={product.reviews} />
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="tabular font-display text-4xl tracking-[-0.03em] text-ink">
                {naira(product.price)}
              </span>
              {product.wasPrice ? (
                <span className="tabular text-lg text-muted-foreground line-through">
                  {naira(product.wasPrice)}
                </span>
              ) : null}
              {product.wasPrice ? (
                <span className="tabular text-sm font-bold text-forest">
                  You save {naira(product.wasPrice - product.price)}
                </span>
              ) : null}
            </div>

            <p className="mt-5 max-w-prose text-pretty leading-relaxed text-ink-soft">
              {product.summary}
            </p>

            {product.ageRestricted ? (
              <p className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-cream p-3.5 text-sm text-ink">
                <span className="shrink-0 rounded-md border border-ink/20 px-1.5 py-0.5 text-xs font-extrabold">
                  18+
                </span>
                Age is confirmed at delivery. Drink responsibly.
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-sm border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="grid h-12 w-12 place-items-center rounded-sm text-ink transition hover:bg-muted"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  className="tabular w-10 text-center font-semibold text-ink"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="grid h-12 w-12 place-items-center rounded-sm text-ink transition hover:bg-muted"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => add(product.id, quantity)}
                className="h-12 flex-1 rounded-sm bg-forest px-8 text-sm font-bold text-cream transition hover:bg-forest-deep sm:flex-none"
              >
                Add to cart
              </button>

              <Link
                to="/cart"
                className="inline-flex h-12 items-center rounded-sm border border-ink/15 px-6 text-sm font-bold text-ink transition hover:border-ink/35"
              >
                View cart
              </Link>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              <Assurance
                icon={ShieldCheck}
                title="Escrow protected"
                body="Vendor is paid after delivery."
              />
              <Assurance
                icon={Truck}
                title="1-3 working days"
                body="Lagos & Abuja delivery window."
              />
              <Assurance icon={RotateCcw} title="7-day returns" body="From the day it arrives." />
            </ul>
          </div>
        </div>

        {related.length ? (
          <section aria-labelledby="related" className="mt-16">
            <SectionHeading
              id="related"
              title={`More in ${CATEGORY_LABEL[product.category]}`}
              action={{ label: "See all", to: "/shop", search: { category: product.category } }}
            />
            <Rail label="Related products" className="mt-6">
              {related.map((item: Product) => (
                <ProductCard key={item.id} product={item} className="w-[10.5rem] sm:w-[12.5rem]" />
              ))}
            </Rail>
          </section>
        ) : null}
      </Container>
    </SiteShell>
  );
}

function Assurance({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <li className="rounded-xl border border-border bg-card p-3.5">
      <Icon className="h-4.5 w-4.5 text-forest" />
      <p className="mt-2 text-sm font-semibold text-ink">{title}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{body}</p>
    </li>
  );
}
