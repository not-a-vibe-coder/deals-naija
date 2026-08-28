import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { useReveal } from "@/lib/reveal";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { AppLink } from "@/components/common/AppLink";
import { ECOSYSTEM_TILES, type EcosystemTile } from "@/data/landing";

function StatusBadge({ status }: { status: EcosystemTile["status"] }) {
  return (
    <span
      className={cn(
        "font-semibold rounded-sm px-2 py-1 text-xs tracking-[0.18em] uppercase",
        status === "live" ? "bg-[#D4FF2E] text-black" : "bg-[#161616] text-[#8A8A82]",
      )}
    >
      {status === "live" ? "Live" : "Soon"}
    </span>
  );
}

function TileBody({ tile }: { tile: EcosystemTile }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-xs tracking-[0.18em] text-[#8A8A82] uppercase">
          {tile.label}
        </p>
        <StatusBadge status={tile.status} />
      </div>

      <h3 className="font-archivo mt-6 mb-3 flex items-center gap-2 text-lg tracking-tight text-[#F7F5EC] uppercase transition-colors duration-150 ease-linear group-hover:text-[#D4FF2E]">
        {tile.name}
        {tile.to ? (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 ease-linear group-hover:translate-x-1"
            aria-hidden="true"
          />
        ) : null}
      </h3>

      <p className="text-sm leading-relaxed text-[#8A8A82]">{tile.description}</p>
    </>
  );
}

/** One account, one wallet: the eight verticals that share the same money. */
export function Ecosystem() {
  const reveal = useReveal();

  return (
    <section id="ecosystem" className="relative border-b border-[#262626] bg-[#050505] py-24">
      <div
        aria-hidden="true"
        className="nd-halftone nd-mask-b pointer-events-none absolute inset-0 opacity-[0.08]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <p className="font-semibold text-xs tracking-[0.18em] text-[#D4FF2E] uppercase">
          One account, one wallet
        </p>
        <h2 className="font-archivo mt-5 mb-6 max-w-4xl text-4xl leading-[1.0] tracking-[-0.02em] text-[#F7F5EC] uppercase lg:text-6xl">
          Every NaijaDeals service runs on the same money.
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-[#8A8A82]">
          Top up once. Shop, eat, book, ride and send from the same balance, with the same escrow
          protecting every single order.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ECOSYSTEM_TILES.map((tile, index) => {
            const shell =
              "group block h-full rounded-sm border border-[#262626] bg-[#111111] p-6 transition-all duration-150 ease-linear";

            let content: ReactNode;
            if (tile.to) {
              content = (
                <AppLink
                  to={tile.to}
                  className={cn(shell, "hover:translate-y-[-2px] hover:border-[#D4FF2E]")}
                >
                  <TileBody tile={tile} />
                </AppLink>
              );
            } else {
              content = (
                <div
                  aria-disabled="true"
                  className={cn(shell, "cursor-default opacity-70 hover:border-[#D4FF2E]")}
                >
                  <TileBody tile={tile} />
                </div>
              );
            }

            return (
              <motion.div key={tile.id} {...reveal(index % 4)}>
                {content}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
