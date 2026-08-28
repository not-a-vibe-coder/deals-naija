import { createFileRoute } from "@tanstack/react-router";
import { Check, Package, Search, Truck } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";

export const Route = createFileRoute("/track-order")({
  validateSearch: (search: Record<string, unknown>): { ref?: string } => ({
    ref: typeof search.ref === "string" && search.ref.trim() ? search.ref.trim() : undefined,
  }),
  component: TrackOrder,
  head: () => ({ meta: [{ title: "Track an order — NaijaDeals" }] }),
});

const STAGES = [
  { label: "Order placed", detail: "Payment held in escrow", icon: Check, done: true },
  { label: "Packed by vendor", detail: "Handed to the courier", icon: Package, done: true },
  { label: "Out for delivery", detail: "Arriving Thursday, 9am - 5pm", icon: Truck, done: false },
  { label: "Delivered", detail: "Escrow releases to the vendor", icon: Check, done: false },
];

function TrackOrder() {
  const { ref } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [value, setValue] = useState(ref ?? "");

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Support"
        title="Track an order"
        description="Enter the reference from your confirmation email or from the Orders page."
      />

      <Container className="py-8 sm:py-10">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            navigate({ search: { ref: value.trim() || undefined } });
          }}
          className="flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <label htmlFor="order-ref" className="sr-only">
              Order reference
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="order-ref"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="ND-2026-04812"
              className="h-12 w-full rounded-sm border border-border bg-card pl-11 pr-4 text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-12 shrink-0 rounded-sm bg-forest px-7 text-sm font-bold text-cream transition hover:bg-forest-deep"
          >
            Track
          </button>
        </form>

        {ref ? (
          <section
            aria-live="polite"
            className="mt-8 max-w-2xl rounded-2xl border border-border bg-card p-5 sm:p-6"
          >
            <p className="text-xs font-bold tracking-[0.14em] text-forest uppercase">
              Reference {ref}
            </p>
            <p className="mt-1 font-display text-xl text-ink">In transit</p>

            <ol className="mt-6 space-y-5">
              {STAGES.map((stage, index) => (
                <li key={stage.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-sm",
                        stage.done
                          ? "bg-forest text-cream"
                          : "border border-border bg-background text-muted-foreground",
                      )}
                    >
                      <stage.icon className="h-4 w-4" />
                    </span>
                    {index < STAGES.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 w-px flex-1",
                          stage.done ? "bg-forest/40" : "bg-border",
                        )}
                      />
                    ) : null}
                  </div>
                  <div className="pb-1">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        stage.done ? "text-ink" : "text-muted-foreground",
                      )}
                    >
                      {stage.label}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{stage.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              Tracking data is sample content in this build. A live order would show courier updates
              here as they arrive.
            </p>
          </section>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Try <span className="font-semibold text-ink">ND-2026-04812</span> to see how tracking
            looks.
          </p>
        )}
      </Container>
    </SiteShell>
  );
}
