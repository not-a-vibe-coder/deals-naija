import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { MarketHeader } from "@/components/layout/MarketHeader";
import { MarketFooter } from "@/components/layout/MarketFooter";

/** Page chrome. Every route renders inside this so navigation never varies. */
export function SiteShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to content
      </a>
      <MarketHeader />
      <main id="main" className={cn("flex-1", className)}>
        {children}
      </main>
      <MarketFooter />
    </div>
  );
}

/** Standard page gutter and maximum content width. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[88rem] px-4 sm:px-6", className)}>{children}</div>
  );
}

/**
 * Page header for the secondary routes (orders, wallet, info pages and so on),
 * so they read as part of the marketplace rather than as loose stubs.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-border relative overflow-hidden border-b bg-[#050505]">
      <div
        aria-hidden="true"
        className="spark-field nd-mask-b pointer-events-none absolute inset-0 opacity-[0.10]"
      />
      <Container className="relative py-12 sm:py-16">
        {eyebrow ? (
          <p className="font-semibold text-forest text-xs tracking-[0.18em] uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="font-display text-ink mt-4 text-4xl tracking-[-0.03em] uppercase sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-pretty text-ink-soft">{description}</p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
    </div>
  );
}
