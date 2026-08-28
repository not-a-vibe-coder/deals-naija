import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Product } from "@/data/catalog";
import { AppLink } from "@/components/common/AppLink";
import { Rail } from "@/components/common/Rail";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Spark } from "@/components/brand/NaijaLogo";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductArt } from "@/components/product/ProductArt";
import { Container } from "@/components/layout/SiteShell";

/**
 * Catalogue module kit.
 *
 * A long marketplace homepage becomes unreadable if every section is the same
 * four-card block, and incoherent if every section invents its own styling.
 * These modules share one heading, one card set and one spacing scale, and vary
 * only in composition - rail, grid, feature split, banner list, spotlight.
 */

type Action = { label: string; to: string; search?: Record<string, unknown> };

export type Surface = "default" | "cream" | "tint";

const SURFACE: Record<Surface, string> = {
  default: "bg-background",
  cream: "bg-cream",
  tint: "bg-forest-tint",
};

export function ModuleSection({
  children,
  surface = "default",
  className,
  labelledBy,
}: {
  children: ReactNode;
  surface?: Surface;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section aria-labelledby={labelledBy} className={cn(SURFACE[surface], className)}>
      <Container className="py-10 sm:py-12">{children}</Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Horizontal rail. For long sets where breadth is the point. */
export function RailModule({
  id,
  title,
  subtitle,
  marker,
  action,
  products,
  surface = "default",
}: {
  id: string;
  title: string;
  subtitle?: string;
  marker?: ReactNode;
  action?: Action;
  products: Product[];
  surface?: Surface;
}) {
  if (!products.length) return null;

  return (
    <ModuleSection surface={surface} labelledBy={id}>
      <SectionHeading id={id} title={title} subtitle={subtitle} marker={marker} action={action} />
      <Rail
        label={`${title} products`}
        className="mt-6"
        contentClassName="[--rail-gutter:1rem] sm:[--rail-gutter:1.5rem]"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="w-[10.5rem] sm:w-[12.5rem]" />
        ))}
      </Rail>
    </ModuleSection>
  );
}

/** Even grid. For sets of three or four where each item deserves equal weight. */
export function GridModule({
  id,
  title,
  subtitle,
  marker,
  action,
  products,
  note,
  surface = "default",
  columns = 4,
}: {
  id: string;
  title: string;
  subtitle?: string;
  marker?: ReactNode;
  action?: Action;
  products: Product[];
  /** Small print under the heading, e.g. the responsible-drinking line. */
  note?: string;
  surface?: Surface;
  columns?: 3 | 4;
}) {
  if (!products.length) return null;

  return (
    <ModuleSection surface={surface} labelledBy={id}>
      <SectionHeading id={id} title={title} subtitle={subtitle} marker={marker} action={action} />
      {note ? <p className="mt-2 text-xs text-muted-foreground">{note}</p> : null}
      <div
        className={cn(
          "mt-6 grid grid-cols-2 gap-3 sm:gap-4",
          columns === 3 ? "lg:grid-cols-3" : "md:grid-cols-3 lg:grid-cols-4",
        )}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </ModuleSection>
  );
}

/** Featured product plus supporting cards. For departments with a clear hero. */
export function FeatureSplitModule({
  id,
  title,
  subtitle,
  action,
  products,
  surface = "default",
}: {
  id: string;
  title: string;
  subtitle?: string;
  action?: Action;
  products: Product[];
  surface?: Surface;
}) {
  const [feature, ...rest] = products;
  if (!feature) return null;

  return (
    <ModuleSection surface={surface} labelledBy={id}>
      <SectionHeading id={id} title={title} subtitle={subtitle} action={action} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <ProductCard product={feature} variant="featured" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {rest.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </ModuleSection>
  );
}

/** Promo panel beside a compact list. For narrow, price-led collections. */
export function BannerListModule({
  id,
  title,
  subtitle,
  marker,
  action,
  products,
  banner,
  surface = "default",
  reverse = false,
}: {
  id: string;
  title: string;
  subtitle?: string;
  marker?: ReactNode;
  action?: Action;
  products: Product[];
  banner: {
    headline: string;
    blurb: string;
    cta: string;
    to: string;
    search?: Record<string, unknown>;
  };
  surface?: Surface;
  /** Flips the panel to the right so consecutive modules do not mirror. */
  reverse?: boolean;
}) {
  if (!products.length) return null;

  return (
    <ModuleSection surface={surface} labelledBy={id}>
      <SectionHeading id={id} title={title} subtitle={subtitle} marker={marker} action={action} />
      <div
        className={cn(
          "mt-6 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
          reverse && "lg:[&>*:first-child]:order-2",
        )}
      >
        <AppLink
          to={banner.to}
          search={banner.search}
          className="group relative flex min-h-[12rem] flex-col justify-end overflow-hidden rounded-2xl bg-forest p-6 transition hover:bg-forest-deep"
        >
          <Spark className="pointer-events-none absolute -right-6 -top-8 h-36 w-36 opacity-30" />
          <p className="relative font-display text-2xl leading-tight tracking-[-0.02em] text-ink">
            {banner.headline}
          </p>
          <p className="relative mt-2 max-w-xs text-sm text-ink/75">{banner.blurb}</p>
          <span className="relative mt-5 inline-flex items-center gap-1.5 self-start rounded-sm bg-spark px-4 py-2 text-sm font-bold text-cream">
            {banner.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </AppLink>

        <ul className="divide-y divide-border rounded-2xl border border-border bg-card p-2">
          {products.slice(0, 4).map((product) => (
            <li key={product.id} className="py-1 first:pt-0 last:pb-0">
              <ProductCard product={product} variant="compact" />
            </li>
          ))}
        </ul>
      </div>
    </ModuleSection>
  );
}

/**
 * Single-product spotlight with a store banner. Used where a collection is real
 * but small - an official brand store, a niche price band - so it reads as
 * curation rather than as an under-filled grid.
 */
export function SpotlightModule({
  id,
  title,
  subtitle,
  eyebrow,
  blurb,
  action,
  product,
  surface = "cream",
}: {
  id: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  blurb: string;
  action?: Action;
  product: Product | undefined;
  surface?: Surface;
}) {
  if (!product) return null;

  return (
    <ModuleSection surface={surface} labelledBy={id}>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid items-center gap-6 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:p-7">
          <div className="relative mx-auto w-full max-w-xs">
            <Spark className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 opacity-40" />
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <ProductArt art={product.art} category={product.category} />
            </div>
          </div>

          <div>
            {eyebrow ? (
              <p className="text-xs font-bold tracking-[0.14em] text-forest uppercase">{eyebrow}</p>
            ) : null}
            <h2
              id={id}
              className="mt-2 font-display text-2xl tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {title}
            </h2>
            {subtitle ? <p className="mt-1 text-sm font-semibold text-forest">{subtitle}</p> : null}
            <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-ink-soft">
              {blurb}
            </p>

            <div className="mt-6 max-w-md">
              <ProductCard product={product} variant="compact" />
            </div>

            {action ? (
              <AppLink
                to={action.to}
                search={action.search}
                className="group mt-5 inline-flex items-center gap-1.5 rounded-sm bg-forest px-5 py-2.5 text-sm font-bold text-cream transition hover:bg-forest-deep"
              >
                {action.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </AppLink>
            ) : null}
          </div>
        </div>
      </div>
    </ModuleSection>
  );
}

/**
 * Two narrow collections side by side. Keeps small sets from each taking a full
 * page-width band of their own.
 */
export function TwoUpModule({
  surface = "default",
  left,
  right,
}: {
  surface?: Surface;
  left: {
    id: string;
    title: string;
    subtitle?: string;
    marker?: ReactNode;
    note?: string;
    action?: Action;
    products: Product[];
  };
  right: {
    id: string;
    title: string;
    subtitle?: string;
    marker?: ReactNode;
    note?: string;
    action?: Action;
    products: Product[];
  };
}) {
  return (
    <ModuleSection surface={surface}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
        {[left, right].map((column) => (
          <div key={column.id}>
            <SectionHeading
              id={column.id}
              title={column.title}
              subtitle={column.subtitle}
              marker={column.marker}
              action={column.action}
            />
            {column.note ? (
              <p className="mt-2 text-xs text-muted-foreground">{column.note}</p>
            ) : null}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              {column.products.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </ModuleSection>
  );
}
