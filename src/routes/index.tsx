import { createFileRoute } from "@tanstack/react-router";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { TrustRow } from "@/components/sections/TrustRow";
import { EscrowSteps } from "@/components/sections/EscrowSteps";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { WalletSection } from "@/components/sections/WalletSection";
import { VendorCta } from "@/components/sections/VendorCta";
import { VendorProof } from "@/components/sections/VendorProof";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "NaijaDeals — Your money doesn't move until you say so." },
      {
        name: "description",
        content:
          "NaijaDeals holds your money in escrow until you confirm the item arrived. One account, one wallet, escrow on every order, across marketplace, food, services, stays, rides, logistics and streaming.",
      },
      { name: "theme-color", content: "#0A0A0A" },
      { property: "og:title", content: "NaijaDeals — Your money doesn't move until you say so." },
      {
        property: "og:description",
        content:
          "Escrow on every order. The vendor only gets paid after the item reaches you and you confirm it is what you ordered.",
      },
    ],
  }),
});

/**
 * The landing page.
 *
 * This is a trust page, not a product grid: escrow is stated in the first
 * heading, diagrammed in the hero and spelled out step by step before any
 * service is mentioned.
 */
function Home() {
  return (
    <div className="nd-page relative min-h-screen bg-[#0A0A0A] font-sans text-[#F7F5EC] selection:bg-[#D4FF2E] selection:text-black">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[70] focus:rounded-sm focus:bg-[#D4FF2E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <TrustRow />
        <EscrowSteps />
        <Ecosystem />
        <WalletSection />
        <VendorCta />
        <VendorProof />
      </main>

      <SiteFooter />

      {/* Print grain: one fixed sheet of feTurbulence noise over everything. */}
      <div className="nd-grain" aria-hidden="true" />
    </div>
  );
}
