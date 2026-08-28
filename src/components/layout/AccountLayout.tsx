import type { ReactNode } from "react";

import { ACCOUNT_NAV } from "@/data/site";
import { AppLink } from "@/components/common/AppLink";
import { NAV_ICONS } from "@/lib/nav-icons";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";

/**
 * Shared frame for the signed-in area. Orders, wallet, notifications and
 * settings are separate routes, but they are one place as far as the person
 * using them is concerned, so they share a persistent sub-navigation.
 */
export function AccountLayout({
  title,
  description,
  children,
  aside,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <SiteShell>
      <PageHeader eyebrow="Your NaijaDeals" title={title} description={description} />

      <Container className="py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
          <nav aria-label="Account sections" className="lg:sticky lg:top-36 lg:self-start">
            <ul className="rail gap-1.5 lg:flex-col lg:overflow-visible">
              {ACCOUNT_NAV.map((item) => {
                const Icon = NAV_ICONS[item.icon];
                return (
                  <li key={item.to} className="lg:w-full">
                    <AppLink
                      to={item.to}
                      activeProps={{ className: "bg-forest text-cream hover:bg-forest" }}
                      className="flex min-h-11 items-center gap-2.5 rounded-sm px-3.5 text-sm font-medium text-cream-soft transition hover:bg-forest-tint hover:text-forest lg:rounded-lg"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </AppLink>
                  </li>
                );
              })}
              <li className="lg:w-full lg:pt-3">
                <AppLink
                  to="/login"
                  className="flex min-h-11 items-center gap-2.5 rounded-sm border border-border px-3.5 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest lg:rounded-lg"
                >
                  <NAV_ICONS.login className="h-4 w-4" />
                  <span className="whitespace-nowrap">Log in</span>
                </AppLink>
              </li>
            </ul>
          </nav>

          <div className="min-w-0 space-y-6">{children}</div>
        </div>

        {aside}
      </Container>
    </SiteShell>
  );
}

/** Card used throughout the account area. */
export function Panel({
  title,
  description,
  children,
  action,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg tracking-[-0.02em] text-ink">{title}</h2>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </div>
      {children ? <div className="mt-5">{children}</div> : null}
    </section>
  );
}
