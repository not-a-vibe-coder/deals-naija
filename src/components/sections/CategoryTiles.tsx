import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { AppLink } from "@/components/common/AppLink";
import { Spark } from "@/components/brand/NaijaLogo";
import { ProductArt, type ArtKey } from "@/components/product/ProductArt";
import { Container } from "@/components/layout/SiteShell";

interface Tile {
  title: string;
  blurb: string;
  to: string;
  search?: Record<string, unknown>;
  art: ArtKey;
  category: string;
  /** The deals tile is the one yellow moment in this row. */
  accent?: boolean;
}

const TILES: Tile[] = [
  {
    title: "Electronics for less",
    blurb: "Phones, laptops & more",
    to: "/shop",
    search: { category: "electronics" },
    art: "laptop",
    category: "electronics",
  },
  {
    title: "Fashion trends you'll love",
    blurb: "New styles weekly",
    to: "/shop",
    search: { category: "fashion" },
    art: "shirt",
    category: "fashion",
  },
  {
    title: "Upgrade your home",
    blurb: "Kitchen & living essentials",
    to: "/shop",
    search: { category: "home" },
    art: "blender",
    category: "home",
  },
  {
    title: "Today's biggest deals",
    blurb: "Save across NaijaShop",
    to: "/deals",
    art: "watch",
    category: "electronics",
    accent: true,
  },
];

/**
 * Discovery tiles. Four equal cards, but the deals tile flips to the brand
 * yellow so the row has a clear destination rather than four equal-weight
 * choices.
 */
export function CategoryTiles() {
  return (
    <section aria-labelledby="discover-title" className="bg-background">
      <Container className="py-12 sm:py-16">
        <h2 id="discover-title" className="sr-only">
          Discover departments
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {TILES.map((tile) => (
            <AppLink
              key={tile.title}
              to={tile.to}
              search={tile.search}
              className={cn(
                "group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-2xl p-5 transition duration-300",
                "hover:-translate-y-1",
                tile.accent
                  ? "bg-spark text-cream "
                  : "border border-border bg-card hover:border-forest/30 ",
              )}
            >
              {tile.accent ? (
                <Spark
                  className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 opacity-25"
                  color="var(--ink)"
                />
              ) : null}

              <div className="relative">
                <p
                  className={cn(
                    "font-display text-lg leading-tight tracking-[-0.02em]",
                    tile.accent ? "text-ink" : "text-ink",
                  )}
                >
                  {tile.title}
                </p>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    tile.accent ? "text-ink/70" : "text-muted-foreground",
                  )}
                >
                  {tile.blurb}
                </p>
              </div>

              <div className="relative mt-4 flex items-end justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-sm font-bold",
                    tile.accent ? "text-ink" : "text-forest",
                  )}
                >
                  Shop now
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="h-20 w-20 shrink-0 overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-105 sm:h-24 sm:w-24">
                  <ProductArt art={tile.art} category={tile.category} />
                </span>
              </div>
            </AppLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
