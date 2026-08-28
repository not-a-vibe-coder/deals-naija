import { useId, useState } from "react";
import { Check, Mail } from "lucide-react";

import { Spark } from "@/components/brand/NaijaLogo";

/**
 * Newsletter capture.
 *
 * No backend, so submission resolves locally into a confirmed state. The
 * consent checkbox gates the button because that is how it would have to behave
 * once a real list is wired up - not as decoration.
 */
export function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <section aria-labelledby={`${id}-title`} className="bg-forest spark-field-ink">
      <div className="mx-auto max-w-[88rem] px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <Spark className="h-7" color="#0A0A0A" />
            <h2
              id={`${id}-title`}
              className="mt-4 font-display text-3xl tracking-[-0.03em] text-ink sm:text-4xl"
            >
              NEW TO NAIJADEALS?
            </h2>
            <p className="mt-3 max-w-md text-pretty text-ink/75">
              Subscribe to our newsletter to get updates on the latest offers, deals and campaigns.
            </p>
          </div>

          {done ? (
            <div className="on-dark flex items-start gap-3 rounded-sm border border-black/25 bg-[#0A0A0A] p-6">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-spark text-cream">
                <Check className="h-5 w-5" strokeWidth={3} />
              </span>
              <div>
                <p className="font-display text-lg text-ink">You&rsquo;re on the list</p>
                <p className="mt-1 text-sm text-ink/75">
                  We sent a confirmation to {email}. Deals land every Thursday morning.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setEmail("");
                    setConsent(false);
                  }}
                  className="text-forest mt-3 text-sm font-semibold underline underline-offset-4"
                >
                  Use a different email
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setDone(true);
              }}
              className="space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <label htmlFor={`${id}-email`} className="sr-only">
                    Email address
                  </label>
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-black/50"
                  />
                  <input
                    id={`${id}-email`}
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="your@email.com"
                    autoComplete="email"
                    className="h-12 w-full rounded-sm border border-black/20 bg-black/[0.08] pr-4 pl-11 text-sm text-black placeholder:text-black/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!consent}
                  className="text-forest h-12 shrink-0 rounded-sm bg-black px-8 text-sm font-bold transition-all duration-150 ease-linear hover:translate-y-[-2px] disabled:cursor-not-allowed disabled:bg-black/25 disabled:text-black/45"
                >
                  Subscribe
                </button>
              </div>

              <label htmlFor={`${id}-consent`} className="flex cursor-pointer items-start gap-3">
                <input
                  id={`${id}-consent`}
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer accent-black"
                />
                <span className="text-sm text-ink/80">
                  I consent to NaijaDeals processing my data to send me newsletters.
                </span>
              </label>

              <p className="max-w-xl text-xs leading-relaxed text-ink/55">
                You can withdraw your consent at any time via the unsubscribe link in any email we
                send you.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
