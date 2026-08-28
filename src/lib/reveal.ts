import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Scroll reveal props for the landing sections.
 *
 * The animation is an enhancement, never the thing that makes content visible:
 * the props are empty until the component has mounted on the client, so the
 * server-rendered markup (and anything without JavaScript, including crawlers)
 * shows the finished state instead of a stack of `opacity: 0` blocks. Reduced
 * motion gets the same treatment.
 *
 * Motion stays mechanical: a 12px step up, 150ms, linear, staggered 80ms.
 */
export function useReveal() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (index = 0) =>
    mounted && !reduceMotion
      ? {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.15, ease: "linear" as const, delay: index * 0.08 },
        }
      : {};
}
