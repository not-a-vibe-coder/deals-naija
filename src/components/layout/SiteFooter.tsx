import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { AppLink } from "@/components/common/AppLink";
import { NaijaLogo } from "@/components/brand/NaijaLogo";
import { FOOTER_COLUMNS, LEGAL_LINKS, MISSION, SOCIALS, type FooterLink } from "@/data/landing";

/** Anchors stay on the page; everything else is a route. */
function FooterAnchor({ link }: { link: FooterLink }) {
  const className =
    "text-sm text-[#8A8A82] transition-colors duration-150 ease-linear hover:text-[#D4FF2E]";

  if (link.to.startsWith("#")) {
    return (
      <a href={link.to} className={className}>
        {link.label}
      </a>
    );
  }

  return (
    <AppLink to={link.to} className={className}>
      {link.label}
    </AppLink>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mt-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
        setEmail("");
      }}
    >
      <label
        htmlFor="nd-newsletter"
        className="font-semibold text-xs tracking-[0.18em] text-[#D4FF2E] uppercase"
      >
        Escrow updates
      </label>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          id="nd-newsletter"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-sm border border-[#262626] bg-[#161616] px-4 py-3 text-sm text-[#F7F5EC] placeholder:text-[#8A8A82]"
        />
        <button
          type="submit"
          className="rounded-sm bg-[#D4FF2E] px-6 py-3 text-sm font-semibold text-black transition-all duration-150 ease-linear hover:translate-y-[-2px] hover:bg-[#B8E500]"
        >
          Subscribe
        </button>
      </div>
      <p className="mt-3 text-xs text-[#8A8A82]" role="status">
        {sent
          ? "You are on the list. We only send product news, never adverts."
          : "Product news only. No adverts, no selling your details."}
      </p>
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#262626] bg-[#050505]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center" aria-label="NaijaDeals home">
              <NaijaLogo markClassName="h-9" wordmarkClassName="text-2xl" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#8A8A82]">{MISSION}</p>

            <ul className="mt-6 flex gap-2">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#262626] bg-[#111111] text-[#8A8A82] transition-all duration-150 ease-linear hover:border-[#D4FF2E] hover:text-[#D4FF2E]"
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-semibold text-xs tracking-[0.18em] text-[#D4FF2E] uppercase">
                {column.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 border-t border-[#262626] pt-10">
          <div className="max-w-xl">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-[#262626]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#8A8A82]">&copy; 2026 NaijaDeals</p>
          <ul className="flex flex-wrap gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <AppLink
                  to={link.to}
                  className="text-xs text-[#8A8A82] transition-colors duration-150 ease-linear hover:text-[#D4FF2E]"
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
