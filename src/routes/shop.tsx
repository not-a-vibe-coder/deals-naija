import { createFileRoute, Link } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  SORT_OPTIONS,
  filterProducts,
  type SortKey,
} from "@/data/catalog";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";
import { ProductCard } from "@/components/product/ProductCard";

export interface ShopSearch {
  q?: string;
  category?: string;
  sort?: SortKey;
}

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));
const VALID_SORTS = new Set<string>(SORT_OPTIONS.map((s) => s.value));

export const Route = createFileRoute("/shop")({
  /**
   * Search state lives in the URL, so a filtered catalogue is shareable and the
   * back button steps through filter changes. Unknown values are dropped rather
   * than rendered, which keeps a hand-edited URL from producing an empty grid.
   */
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const q = typeof search.q === "string" && search.q.trim() ? search.q.trim() : undefined;
    const category =
      typeof search.category === "string" && VALID_CATEGORIES.has(search.category)
        ? search.category
        : undefined;
    const sort =
      typeof search.sort === "string" && VALID_SORTS.has(search.sort)
        ? (search.sort as SortKey)
        : undefined;
    return { q, category, sort };
  },
  component: Shop,
  head: () => ({
    meta: [
      { title: "Shop all — NaijaDeals" },
      {
        name: "description",
        content: "Browse the full NaijaShop catalogue across every department, in naira.",
      },
    ],
  }),
});

function Shop() {
  const { q, category, sort } = Route.useSearch();
  const navigate = Route.useNavigate();

  const results = filterProducts({ query: q, category, sort });
  const activeCategory = category ?? "all";

  const heading = q
    ? `Results for "${q}"`
    : category
      ? (CATEGORY_LABEL[category] ?? "Shop all")
      : "Shop all";

  return (
    <SiteShell>
      <PageHeader
        eyebrow="NaijaShop"
        title={heading}
        description={
          q
            ? undefined
            : "Every department on the marketplace, from verified vendors, priced in naira."
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          {(q || category) && (
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-card px-3 py-1.5 text-sm font-medium text-ink transition hover:border-forest hover:text-forest"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </Link>
          )}
        </div>
      </PageHeader>

      <Container className="py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Filter by category" className="rail gap-1.5">
            <FilterChip to={{ q, sort }} active={activeCategory === "all"}>
              All
            </FilterChip>
            {CATEGORIES.map((c) => (
              <FilterChip
                key={c.id}
                to={{ q, sort, category: c.id }}
                active={activeCategory === c.id}
              >
                {c.label}
              </FilterChip>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="sr-only">
              Sort results
            </label>
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
            <select
              id="sort"
              value={sort ?? "relevance"}
              onChange={(event) =>
                navigate({
                  search: (prev) => ({
                    ...prev,
                    sort:
                      event.target.value === "relevance"
                        ? undefined
                        : (event.target.value as SortKey),
                  }),
                })
              }
              className="h-9 cursor-pointer rounded-sm border border-border bg-card px-3 text-sm font-medium text-ink focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
          {results.length === 1 ? "1 product" : `${results.length} products`}
        </p>

        {results.length ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <p className="font-display text-xl text-ink">Nothing matched that</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Try a shorter search, or browse a department to see what vendors are listing right
              now.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex h-11 items-center rounded-sm bg-forest px-6 text-sm font-bold text-cream transition hover:bg-forest-deep"
            >
              Browse everything
            </Link>
          </div>
        )}
      </Container>
    </SiteShell>
  );
}

function FilterChip({
  to,
  active,
  children,
}: {
  to: ShopSearch;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      to="/shop"
      search={to}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-9 shrink-0 items-center rounded-sm px-3.5 text-sm font-medium transition-colors",
        active
          ? "bg-forest text-cream"
          : "border border-border bg-card text-ink-soft hover:border-forest hover:text-forest",
      )}
    >
      {children}
    </Link>
  );
}
