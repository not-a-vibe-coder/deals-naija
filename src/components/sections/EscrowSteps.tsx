import { motion } from "framer-motion";

import { useReveal } from "@/lib/reveal";

import { ESCROW_STEPS } from "@/data/landing";

/**
 * The loudest block on the page: solid acid, black type, five steps.
 *
 * Nigerian buyers are used to sending money to a stranger account and hoping.
 * This section exists to end that, so it inverts the whole page to stop the
 * scroll rather than sitting politely on black.
 */
export function EscrowSteps() {
  const reveal = useReveal();

  return (
    <section id="escrow" className="border-y border-[#262626] bg-[#D4FF2E] py-24 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-semibold text-xs tracking-[0.18em] text-black uppercase">
          The part that matters
        </p>
        <h2 className="font-archivo mt-5 mb-6 max-w-4xl text-4xl leading-[1.0] tracking-[-0.02em] uppercase lg:text-6xl">
          Nobody runs away with your money.
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-black/70">
          Five steps, the same on every order, whether you are buying a phone in Lagos or booking an
          artisan in Kano.
        </p>

        {/* the hard dashed rule the steps hang from, desktop only */}
        <div
          aria-hidden="true"
          className="nd-dash-x mt-16 hidden h-[2px] w-full text-black lg:block"
        />

        <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5">
          {ESCROW_STEPS.map((step, index) => (
            <motion.li
              key={step.number}
              className="relative rounded-sm bg-[#0A0A0A] p-6"
              {...reveal(index)}
            >
              <span className="font-pixel block text-4xl leading-none text-[#D4FF2E]">
                {step.number}
              </span>
              <h3 className="font-archivo mt-5 mb-3 text-lg tracking-tight text-[#D4FF2E] uppercase">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#8A8A82]">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <p className="mt-12 max-w-3xl border-t-2 border-black/20 pt-8 text-lg leading-relaxed text-black">
          <span className="font-archivo uppercase">Dispute open?</span> The money does not move. Not
          to the vendor, not to us. It sits in escrow until the dispute is closed.
        </p>
      </div>
    </section>
  );
}
