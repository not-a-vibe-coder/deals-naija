import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Bell, ShieldCheck, Wallet } from "lucide-react";

import { ECOSYSTEM, ECOSYSTEM_STATEMENT } from "@/data/site";
import { AppLink } from "@/components/common/AppLink";
import { Spark } from "@/components/brand/NaijaLogo";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";

export const Route = createFileRoute("/ecosystem")({
  component: Ecosystem,
  head: () => ({
    meta: [
      { title: "One account. One ecosystem. — NaijaDeals" },
      { name: "description", content: ECOSYSTEM_STATEMENT },
    ],
  }),
});

const SHARED = [
  {
    icon: Wallet,
    title: "One wallet",
    body: "Top up once. The same balance pays for a blender, a ride or a parcel.",
  },
  {
    icon: ShieldCheck,
    title: "One protection standard",
    body: "Escrow, disputes and refunds work the same way in every service.",
  },
  {
    icon: Bell,
    title: "One inbox",
    body: "Order updates, delivery alerts and deals arrive in a single notification feed.",
  },
];

function Ecosystem() {
  const [live, ...upcoming] = ECOSYSTEM;

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Ecosystem"
        title="One account. One ecosystem."
        description={ECOSYSTEM_STATEMENT}
      />

      <Container className="py-10 sm:py-12">
        <div className="grid gap-3 sm:grid-cols-3">
          {SHARED.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-5">
              <item.icon className="h-5 w-5 text-forest" />
              <p className="mt-3 font-display text-base text-ink">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">Services</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            NaijaShop is live today. The rest are in build and will open on this same account.
          </p>

          <ul className="mt-6 space-y-3">
            <li>
              <AppLink
                to={live.to ?? "/shop"}
                className="group flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-forest p-5 transition hover:bg-forest-deep"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cream">
                  <Spark className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg text-ink">{live.name}</span>
                    <span className="rounded-sm bg-spark px-2 py-0.5 text-[0.625rem] font-extrabold tracking-[0.08em] text-cream uppercase">
                      Available
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm text-ink/75">
                    {live.label} &middot; {live.description}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-cream px-4 py-2 text-sm font-bold text-forest">
                  Open NaijaShop
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </AppLink>
            </li>

            {upcoming.map((service) => (
              <li key={service.id}>
                <div
                  aria-disabled="true"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-border bg-muted/50 p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-card">
                    <Spark className="h-5 w-5 opacity-35" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg text-ink-soft">{service.name}</span>
                      <span className="rounded-sm border border-border px-2 py-0.5 text-[0.625rem] font-extrabold tracking-[0.08em] text-muted-foreground uppercase">
                        Soon
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {service.label} &middot; {service.description}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">In build</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </SiteShell>
  );
}
