import { motion } from "framer-motion";

import { useReveal } from "@/lib/reveal";

import { AppLink } from "@/components/common/AppLink";
import { VENDOR_PERKS } from "@/data/landing";

/** Second acid inversion: the sell side of the same promise. */
export function VendorCta() {
  const reveal = useReveal();

  return (
    <section id="vendors" className="border-b border-[#262626] bg-[#D4FF2E] py-24 text-black">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-xs tracking-[0.18em] text-black uppercase">
            For sellers
          </p>
          <h2 className="font-archivo mt-5 mb-6 text-4xl leading-[1.0] tracking-[-0.02em] uppercase lg:text-6xl">
            Keep selling where you already sell.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-black/75">
            Your customers already found you on Instagram and WhatsApp. NaijaDeals just makes them
            trust you enough to pay. Send a NaijaDeals link, get paid when it lands.
          </p>

          <AppLink
            to="/login"
            className="mt-10 inline-flex items-center rounded-sm bg-black px-7 py-3.5 text-sm font-semibold text-[#D4FF2E] transition-all duration-150 ease-linear hover:translate-y-[-2px]"
          >
            Start selling
          </AppLink>
        </div>

        <ul className="space-y-4">
          {VENDOR_PERKS.map((perk, index) => (
            <motion.li key={perk.id} className="rounded-sm bg-[#0A0A0A] p-6" {...reveal(index)}>
              <h3 className="font-archivo mb-3 text-lg tracking-tight text-[#D4FF2E] uppercase">
                {perk.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#8A8A82]">{perk.body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
