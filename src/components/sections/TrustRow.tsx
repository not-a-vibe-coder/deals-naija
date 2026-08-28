import { motion } from "framer-motion";

import { useReveal } from "@/lib/reveal";

import { TRUST_ITEMS } from "@/data/landing";

/**
 * Four promises, overlapping the fold so the first scroll lands on proof
 * rather than on more marketing.
 */
export function TrustRow() {
  const reveal = useReveal();

  return (
    <section aria-label="Why NaijaDeals is safe" className="relative z-10 -mt-6 pb-24 lg:-mt-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 rounded-sm border border-[#262626] bg-[#111111] p-8 md:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.id} className="group" {...reveal(index)}>
                <Icon
                  className="h-7 w-7 text-[#D4FF2E] transition-transform duration-150 ease-linear group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-archivo mt-4 text-lg tracking-tight text-[#F7F5EC] uppercase transition-colors duration-150 ease-linear group-hover:text-[#D4FF2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8A8A82]">{item.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
