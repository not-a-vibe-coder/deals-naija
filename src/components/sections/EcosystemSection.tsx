import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { AppLink } from "@/components/common/AppLink";
import { Spark } from "@/components/brand/NaijaLogo";
import { Container } from "@/components/layout/SiteShell";
import { ECOSYSTEM } from "@/data/site";

/**
 * The ecosystem map.
 *
 * NaijaShop is the only live destination, so it gets the only filled card and
 * the only link. Everything else is rendered as a deliberate preview - dimmed,
 * marked Soon, and not focusable - rather than as a link that goes nowhere.
 */
export function EcosystemSection() {
  const [live, ...upcoming] = ECOSYSTEM;

  return (
    <section
      aria-labelledby="ecosystem-title"
      className="relative overflow-hidden bg-forest-deep spark-field"
    >
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <Spark className="h-8 w-8" />
            <h2
              id="ecosystem-title"
              className="mt-4 font-display text-3xl tracking-[-0.03em] text-ink sm:text-4xl"
            >
              One account.
              <br />
              One ecosystem.
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-ink/75">
              NaijaDeals is built so you can shop, eat, book and send through one connected
              experience. The same login, the same wallet, the same support desk - whichever service
              you open.
            </p>
            <AppLink
              to="/ecosystem"
              className="group mt-7 inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-sm font-bold text-ink transition hover:border-spark hover:text-spark"
            >
              Explore the ecosystem
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </AppLink>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <li className="sm:col-span-2 xl:col-span-3">
              <AppLink
                to={live.to ?? "/shop"}
                className="group flex items-center gap-5 rounded-2xl bg-cream p-5 transition hover:-translate-y-0.5 "
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest">
                  <Spark className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg tracking-[-0.02em] text-ink">
                      {live.name}
                    </span>
                    <span className="rounded-sm bg-forest px-2 py-0.5 text-[0.625rem] font-extrabold tracking-[0.08em] text-cream uppercase">
                      Available
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-soft">
                    {live.label} &middot; {live.description}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" />
              </AppLink>
            </li>

            {upcoming.map((service) => (
              <li key={service.id}>
                <div
                  aria-disabled="true"
                  className={cn(
                    "flex h-full flex-col rounded-2xl border border-border bg-[#161616] p-4",
                    "cursor-not-allowed select-none",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-base text-ink/70">{service.name}</p>
                    <span className="shrink-0 rounded-sm border border-border px-2 py-0.5 text-[0.625rem] font-extrabold tracking-[0.08em] text-ink/50 uppercase">
                      Soon
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-spark/70">{service.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink/45">{service.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
