import { createFileRoute } from "@tanstack/react-router";

import { PRODUCTS, byTag, discountPercent } from "@/data/catalog";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";
import { Countdown } from "@/components/common/Countdown";
import { DealChip, SectionHeading } from "@/components/common/SectionHeading";
import { Spark } from "@/components/brand/NaijaLogo";
import { ProductCard } from "@/components/product/ProductCard";

export const Route = createFileRoute("/deals")({
  component: Deals,
  head: () => ({
    meta: [
      { title: "All deals — NaijaDeals" },
      {
        name: "description",
        content: "Flash deals, hot deals and the steepest discounts on NaijaShop right now.",
      },
    ],
  }),
});

function Deals() {
  const flash = byTag("flash");
  const hot = byTag("hot");
  const biggest = PRODUCTS.slice()
    .filter((product) => discountPercent(product) !== null)
    .sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0))
    .slice(0, 10);

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Deals"
        title="Every deal, one place"
        description="Discounts refresh through the day. Prices shown are what you pay in naira, before delivery."
      >
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#050505] px-4 py-3 sm:w-fit">
          <Spark className="h-5 w-5 animate-spark" />
          <span className="text-sm font-bold text-ink">Flash deals end in</span>
          <Countdown onDark />
        </div>
      </PageHeader>

      <Container className="space-y-12 py-10 sm:space-y-14 sm:py-12">
        <section aria-labelledby="deals-flash">
          <SectionHeading
            id="deals-flash"
            title="Flash Deals"
            subtitle="Limited stock, limited window"
            marker={<DealChip>Flash</DealChip>}
          />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {flash.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section aria-labelledby="deals-hot">
          <SectionHeading
            id="deals-hot"
            title="Hot deals right now"
            subtitle="What everyone is adding to cart"
            marker={<DealChip>Hot</DealChip>}
          />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {hot.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section aria-labelledby="deals-biggest">
          <SectionHeading
            id="deals-biggest"
            title="Biggest discounts"
            subtitle="Sorted by how much comes off the original price"
            action={{ label: "Open in shop", to: "/shop", search: { sort: "discount" } }}
          />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {biggest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </Container>
    </SiteShell>
  );
}
