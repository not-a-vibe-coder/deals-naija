import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { naira } from "@/lib/format";
import { useReveal } from "@/lib/reveal";
import { WALLET_BALANCE, WALLET_FEATURES, WALLET_TRANSACTIONS } from "@/data/landing";
import { Spark } from "@/components/brand/NaijaLogo";

/**
 * Counts to `target` in discrete jumps rather than a smooth ramp, so the digits
 * tick visibly - the same stepped feel as the escrow diagram.
 */
function useSteppedCount(target: number, run: boolean, ticks = 26, duration = 1100) {
  // Starts on the final figure so server-rendered and no-JS visitors read a
  // real balance; the ticker resets to zero only once it is actually running.
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!run) return;

    let frame = 0;
    setValue(0);
    const start = performance.now();
    const step = () => {
      const elapsed = performance.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const stepped = Math.round(progress * ticks) / ticks;
      setValue(Math.round(target * stepped));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [run, target, ticks, duration]);

  return value;
}

function WalletCard() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const counted = useSteppedCount(WALLET_BALANCE, inView && !reduceMotion);
  const balance = reduceMotion ? WALLET_BALANCE : counted;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-sm border border-[#262626] bg-[#111111] p-7"
    >
      <Spark
        className="pointer-events-none absolute -top-4 -right-8 h-28 w-auto opacity-20"
        color="#D4FF2E"
      />

      <p className="font-semibold text-xs tracking-[0.18em] text-[#F7F5EC] uppercase">
        Available balance
      </p>

      <p className="font-archivo mt-4 text-4xl tracking-[-0.02em] text-[#F7F5EC] tabular-nums sm:text-5xl">
        {naira(balance)}
      </p>

      <p className="mt-3 text-sm text-[#8A8A82]">
        NaijaWallet, held in naira. Escrow balances are listed separately until released.
      </p>

      <div className="mt-7 rounded-sm bg-[#161616] p-1">
        <p className="font-semibold px-4 pt-3 pb-2 text-[0.625rem] tracking-[0.18em] text-[#8A8A82] uppercase">
          Recent activity
        </p>
        <ul className="divide-y divide-[#262626]">
          {WALLET_TRANSACTIONS.map((tx) => (
            <li key={tx.id} className="flex items-center justify-between gap-4 px-4 py-4">
              <div>
                <p className="text-sm font-medium text-[#F7F5EC]">{tx.label}</p>
                <p className="mt-1 text-xs text-[#8A8A82]">{tx.meta}</p>
              </div>
              <p
                className={cn(
                  "text-sm font-semibold tabular-nums",
                  tx.amount > 0 ? "text-[#D4FF2E]" : "text-[#8A8A82]",
                )}
              >
                {tx.amount > 0 ? "+" : "-"}
                {naira(Math.abs(tx.amount))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** NaijaWallet: one balance behind every service on the page. */
export function WalletSection() {
  const reveal = useReveal();

  return (
    <section id="wallet" className="border-b border-[#262626] bg-[#0A0A0A] py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2">
        <div className="relative">
          <div
            aria-hidden="true"
            className="nd-halftone pointer-events-none absolute -top-10 -left-8 h-28 w-28 opacity-[0.18]"
          />
          <p className="font-semibold relative text-xs tracking-[0.18em] text-[#D4FF2E] uppercase">
            NaijaWallet
          </p>
          <h2 className="font-archivo relative mt-5 mb-6 text-4xl leading-[1.0] tracking-[-0.02em] text-[#F7F5EC] uppercase lg:text-6xl">
            One balance. Every service.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-[#8A8A82]">
            Your wallet is the account every NaijaDeals service settles into. Money you are owed
            comes back here immediately, so a cancelled order never turns into a week of phone
            calls.
          </p>

          <ul className="mt-10 space-y-3">
            {WALLET_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.li
                  key={feature.id}
                  className="flex items-start gap-4 rounded-sm bg-[#161616] p-5"
                  {...reveal(index)}
                >
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D4FF2E]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-[#F7F5EC]">{feature.text}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <div className="lg:pl-6">
          <WalletCard />
        </div>
      </div>
    </section>
  );
}
