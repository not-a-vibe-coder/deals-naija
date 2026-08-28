import { createFileRoute, Link } from "@tanstack/react-router";
import { PackageCheck, Truck } from "lucide-react";

import { naira } from "@/lib/format";
import { getProduct } from "@/data/catalog";
import { AccountLayout, Panel } from "@/components/layout/AccountLayout";
import { ProductArt } from "@/components/product/ProductArt";

export const Route = createFileRoute("/orders")({
  component: Orders,
  head: () => ({ meta: [{ title: "Orders — NaijaDeals" }] }),
});

/** Mock order history. A real build would load these for the signed-in account. */
const ORDERS = [
  {
    reference: "ND-2026-04812",
    placed: "24 August 2026",
    status: "In transit" as const,
    eta: "Arriving Thursday",
    items: [
      { id: "wireless-earbuds-pro", quantity: 1 },
      { id: "power-bank-10000", quantity: 2 },
    ],
  },
  {
    reference: "ND-2026-04533",
    placed: "11 August 2026",
    status: "Delivered" as const,
    eta: "Delivered 14 August",
    items: [{ id: "bedsheet-set-6pc", quantity: 1 }],
  },
];

function Orders() {
  return (
    <AccountLayout
      title="Orders"
      description="Track deliveries, start a return, or open a dispute while escrow is still holding payment."
    >
      {ORDERS.map((order) => {
        const lines = order.items.flatMap((item) => {
          const product = getProduct(item.id);
          return product ? [{ product, quantity: item.quantity }] : [];
        });
        const total = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
        const delivered = order.status === "Delivered";

        return (
          <Panel
            key={order.reference}
            title={order.reference}
            description={`Placed ${order.placed}`}
            action={
              <span
                className={
                  delivered
                    ? "inline-flex items-center gap-1.5 rounded-sm bg-forest-tint px-3 py-1.5 text-xs font-bold text-forest"
                    : "inline-flex items-center gap-1.5 rounded-sm bg-spark px-3 py-1.5 text-xs font-bold text-cream"
                }
              >
                {delivered ? (
                  <PackageCheck className="h-3.5 w-3.5" />
                ) : (
                  <Truck className="h-3.5 w-3.5" />
                )}
                {order.status}
              </span>
            }
          >
            <ul className="divide-y divide-border">
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3 py-3 first:pt-0">
                  <Link
                    to="/product/$id"
                    params={{ id: product.id }}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-lg"
                    aria-label={product.name}
                  >
                    <ProductArt art={product.art} category={product.category} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to="/product/$id"
                      params={{ id: product.id }}
                      className="clamp-1 text-sm font-medium text-ink hover:text-forest"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {product.vendor} &middot; Qty {quantity}
                    </p>
                  </div>
                  <p className="tabular shrink-0 text-sm font-semibold text-ink">
                    {naira(product.price * quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <p className="text-sm text-muted-foreground">{order.eta}</p>
              <div className="flex flex-wrap items-center gap-2">
                <p className="tabular mr-2 text-sm font-extrabold text-ink">{naira(total)}</p>
                <Link
                  to="/track-order"
                  search={{ ref: order.reference }}
                  className="inline-flex h-9 items-center rounded-sm bg-forest px-4 text-xs font-bold text-cream transition hover:bg-forest-deep"
                >
                  Track order
                </Link>
                <Link
                  to="/info/$slug"
                  params={{ slug: delivered ? "returns" : "buyer-protection" }}
                  className="inline-flex h-9 items-center rounded-sm border border-border px-4 text-xs font-bold text-ink transition hover:border-forest hover:text-forest"
                >
                  {delivered ? "Start a return" : "Report an issue"}
                </Link>
              </div>
            </div>
          </Panel>
        );
      })}

      <Panel
        title="Older orders"
        description="Orders older than 12 months are archived. Ask support to restore one if you need it."
      />
    </AccountLayout>
  );
}
