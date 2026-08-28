import { ArrowRight } from "lucide-react";

import { byTag } from "@/data/catalog";
import { Spark } from "@/components/brand/NaijaLogo";
import { Countdown } from "@/components/common/Countdown";
import { Rail } from "@/components/common/Rail";
import { ProductCard } from "@/components/product/ProductCard";
import { Container } from "@/components/layout/SiteShell";
import { AppLink } from "@/components/common/AppLink";

/**
 * Flash deals.
 *
 * The one full-strength dark moment on the page. Light product cards on a
 * charcoal ground make the rail read as a distinct event, and the countdown
 * carries the urgency instead of animation or colour noise.
 */
export function FlashDeals() {
  const deals = byTag("flash");

  return (
    <section aria-labelledby="flash-title" className="bg-[#050505]">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-spark">
              <Spark className="h-6 w-6 animate-spark" color="var(--ink)" />
            </span>
            <div>
              <h2
                id="flash-title"
                className="font-display text-2xl tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Flash Deals
              </h2>
              <p className="text-sm text-ink/60">Up to 60% off, while stock lasts</p>
            </div>
            <div className="flex items-center gap-2.5 sm:ml-4">
              <span className="text-xs font-bold tracking-[0.1em] text-ink/60 uppercase">
                Ends in
              </span>
              <Countdown onDark />
            </div>
          </div>

          <AppLink
            to="/deals"
            className="group inline-flex items-center gap-1.5 rounded-sm bg-[#161616] px-4 py-2 text-sm font-bold text-spark transition hover:bg-[#161616]"
          >
            See all deals
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </AppLink>
        </div>

        <Rail
          label="Flash deals products"
          className="mt-7"
          contentClassName="[--rail-gutter:1rem] sm:[--rail-gutter:1.5rem]"
        >
          {deals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="w-[10.5rem] sm:w-[12.5rem]"
            />
          ))}
        </Rail>
      </Container>
    </section>
  );
}
