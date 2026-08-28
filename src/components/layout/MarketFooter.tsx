import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, ShieldCheck, Twitter, Wallet, Youtube } from "lucide-react";
import type { ComponentType } from "react";

import { AppLink } from "@/components/common/AppLink";
import { NaijaLogo } from "@/components/brand/NaijaLogo";
import { Newsletter } from "@/components/layout/Newsletter";
import { ECOSYSTEM, ECOSYSTEM_STATEMENT, FOOTER_GROUPS, SOCIAL_LINKS } from "@/data/site";

const SOCIAL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Instagram,
  X: Twitter,
  Facebook,
  YouTube: Youtube,
};

export function MarketFooter() {
  return (
    <>
      <Newsletter />

      <footer className="bg-[#050505] text-ink">
        <div className="mx-auto max-w-[88rem] px-4 py-14 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
            <div>
              <Link to="/" aria-label="NaijaDeals home">
                <NaijaLogo onDark plate markClassName="h-11 w-11" wordmarkClassName="text-2xl" />
              </Link>
              <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-ink/70">
                {ECOSYSTEM_STATEMENT}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                <li>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-semibold text-ink/85">
                    <ShieldCheck className="h-3.5 w-3.5 text-spark" />
                    Escrow protected
                  </span>
                </li>
                <li>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-semibold text-ink/85">
                    <Wallet className="h-3.5 w-3.5 text-spark" />
                    Pay in Naira
                  </span>
                </li>
              </ul>

              <ul className="mt-6 flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICONS[social.short];
                  return (
                    <li key={social.short}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                        className="grid h-10 w-10 place-items-center rounded-sm border border-border text-ink/80 transition hover:border-spark hover:text-spark"
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {FOOTER_GROUPS.map((group) => (
                <nav key={group.title} aria-label={group.title}>
                  <h2 className="text-xs font-bold tracking-[0.12em] text-spark uppercase">
                    {group.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <AppLink
                          to={link.to}
                          className="story-link text-sm text-ink/70 transition-colors hover:text-ink"
                        >
                          {link.label}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <nav aria-label="Ecosystem">
                <h2 className="text-xs font-bold tracking-[0.12em] text-spark uppercase">
                  Ecosystem
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {ECOSYSTEM.map((service) => (
                    <li key={service.id}>
                      {service.to ? (
                        <AppLink
                          to={service.to}
                          className="story-link text-sm text-ink/70 transition-colors hover:text-ink"
                        >
                          {service.name}
                        </AppLink>
                      ) : (
                        <span className="text-sm text-ink/40">
                          {service.name}
                          <span className="ml-1.5 text-[0.625rem] font-bold tracking-wide uppercase">
                            Soon
                          </span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 NaijaDeals. All rights reserved.</p>
            <p>Prices shown in Nigerian Naira. Drink responsibly. 18+ where marked.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
