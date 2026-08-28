import { VENDOR_QUOTES, type VendorQuote } from "@/data/landing";

function QuoteCard({ quote }: { quote: VendorQuote }) {
  return (
    <figure className="w-[19rem] shrink-0 rounded-sm border border-[#262626] bg-[#111111] p-6 sm:w-[22rem]">
      <blockquote className="text-base leading-relaxed text-[#F7F5EC]">{quote.quote}</blockquote>
      <figcaption className="mt-5 border-t border-[#262626] pt-4">
        <p className="text-base font-semibold text-[#D4FF2E]">{quote.name}</p>
        <p className="font-semibold mt-1 text-xs tracking-[0.18em] text-[#8A8A82] uppercase">
          {quote.business}, {quote.city}
        </p>
      </figcaption>
    </figure>
  );
}

/**
 * One marquee row. The quote list is rendered twice so the track can translate
 * exactly half its width and loop with no visible seam; the duplicate is hidden
 * from assistive tech.
 */
function MarqueeRow({
  quotes,
  direction,
  duration,
}: {
  quotes: VendorQuote[];
  direction: "forward" | "reverse";
  duration: string;
}) {
  return (
    <div className="nd-marquee-row nd-mask-x overflow-hidden">
      <div
        className="nd-marquee-track flex w-max gap-4"
        data-direction={direction}
        style={{ "--nd-marquee-duration": duration } as React.CSSProperties}
      >
        <div className="flex shrink-0 gap-4">
          {quotes.map((quote) => (
            <QuoteCard key={quote.id} quote={quote} />
          ))}
        </div>
        <div className="flex shrink-0 gap-4" aria-hidden="true">
          {quotes.map((quote) => (
            <QuoteCard key={`${quote.id}-clone`} quote={quote} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Vendor proof: two rows marching in opposite directions, pausing on hover. */
export function VendorProof() {
  // Both rows carry all six quotes so one copy of the track is always wider
  // than the viewport, which is what keeps the loop seamless.
  const topRow = VENDOR_QUOTES;
  const bottomRow = [...VENDOR_QUOTES].reverse();

  return (
    <section
      aria-label="What vendors say"
      className="relative overflow-hidden border-b border-[#262626] bg-[#050505] py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div
          aria-hidden="true"
          className="nd-halftone pointer-events-none absolute -top-8 left-2 h-24 w-24 opacity-[0.18]"
        />
        <p className="font-semibold relative text-xs tracking-[0.18em] text-[#D4FF2E] uppercase">
          Vendors on NaijaDeals
        </p>
        <h2 className="font-archivo relative mt-5 mb-6 max-w-3xl text-4xl leading-[1.0] tracking-[-0.02em] text-[#F7F5EC] uppercase lg:text-6xl">
          Sales close faster when nobody has to trust a stranger.
        </h2>
      </div>

      <div className="mt-14 space-y-4">
        <MarqueeRow quotes={topRow} direction="forward" duration="42s" />
        <MarqueeRow quotes={bottomRow} direction="reverse" duration="52s" />
      </div>
    </section>
  );
}
