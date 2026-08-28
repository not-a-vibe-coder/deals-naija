import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/data/landing";
import { AppLink } from "@/components/common/AppLink";
import { NaijaLogo } from "@/components/brand/NaijaLogo";

/**
 * Landing page chrome: transparent, sitting over the hero halftone.
 *
 * The active link is driven by a scroll-spy over the in-page sections, so the
 * hard acid bar always marks where the reader actually is.
 */
export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.watch).filter(Boolean) as string[];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) return;

    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        setActive(ids.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkClass = "relative text-sm font-medium transition-all duration-150 ease-linear";

  return (
    <header className="absolute top-0 right-0 left-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link
          to="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
          aria-label="NaijaDeals home"
        >
          <NaijaLogo markClassName="h-7" wordmarkClassName="text-xl" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) =>
            link.kind === "route" ? (
              <AppLink
                key={link.label}
                to={link.href}
                className={cn(linkClass, "text-[#8A8A82] hover:text-[#F7F5EC]")}
              >
                {link.label}
              </AppLink>
            ) : (
              <a
                key={link.label}
                href={link.href}
                aria-current={active === link.watch ? "true" : undefined}
                className={cn(
                  linkClass,
                  active === link.watch ? "text-[#F7F5EC]" : "text-[#8A8A82] hover:text-[#F7F5EC]",
                )}
              >
                {link.label}
                {active === link.watch ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-[3px] w-full bg-[#D4FF2E]"
                  />
                ) : null}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <AppLink
            to="/wallet"
            className="hidden rounded-sm bg-[#D4FF2E] px-6 py-2.5 text-sm font-semibold text-black transition-all duration-150 ease-linear hover:translate-y-[-2px] hover:bg-[#B8E500] md:inline-flex"
          >
            Open your wallet
          </AppLink>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="nd-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#262626] bg-[#111111] text-[#F7F5EC] transition-all duration-150 ease-linear hover:border-[#D4FF2E] hover:text-[#D4FF2E] md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="nd-mobile-nav"
          aria-label="Primary, mobile"
          className="mx-6 border border-[#262626] bg-[#111111] md:hidden"
        >
          <ul className="divide-y divide-[#262626]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.kind === "route" ? (
                  <AppLink
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-4 text-sm font-medium text-[#F7F5EC] transition-all duration-150 ease-linear hover:bg-[#161616] hover:text-[#D4FF2E]"
                  >
                    {link.label}
                  </AppLink>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-4 text-sm font-medium text-[#F7F5EC] transition-all duration-150 ease-linear hover:bg-[#161616] hover:text-[#D4FF2E]"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <AppLink
                to="/wallet"
                onClick={() => setOpen(false)}
                className="block bg-[#D4FF2E] px-5 py-4 text-sm font-semibold text-black"
              >
                Open your wallet
              </AppLink>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
