import { ArrowRight } from "lucide-react";

import { AppLink } from "@/components/common/AppLink";
import { ESCROW_CHAIN } from "@/data/landing";

/** Stepped-corner rectangle: an octagon with square 6-unit steps, no curves. */
function steppedRect(x: number, y: number, w: number, h: number, s = 6) {
  return [
    `M${x + s},${y}`,
    `H${x + w - s}`,
    `V${y + s}`,
    `H${x + w}`,
    `V${y + h - s}`,
    `H${x + w - s}`,
    `V${y + h}`,
    `H${x + s}`,
    `V${y + h - s}`,
    `H${x}`,
    `V${y + s}`,
    `H${x + s}`,
    "Z",
  ].join(" ");
}

const NODE_X = 72;
const NODE_W = 224;
const NODE_H = 60;
const RAIL_X = 36;
/** Node centres, 128 units apart - the parcel animation steps by the same gap. */
const NODE_CENTRES = [46, 174, 302, 430];

const NODE_CAPTIONS = ["Order funded", "Money held", "Proof captured", "Settled after you confirm"];

/**
 * The escrow chain, drawn as inline SVG. A parcel walks the rail, stops dead at
 * the escrow node and visibly locks there before continuing. The pause is the
 * whole message; the motion is stepped so it reads mechanical, not floaty.
 */
function EscrowDiagram() {
  return (
    <figure className="relative border border-[#262626] bg-[#111111] p-5 sm:p-7">
      <figcaption className="sr-only">
        How escrow works on NaijaDeals, in five steps. One: you pay, and your money enters
        NaijaDeals escrow rather than the vendor account. Two: we hold it while the vendor ships,
        and the vendor cannot touch it. Three: a rider delivers, and proof of delivery is captured
        and timestamped. Four: you have 72 hours to confirm, and opening a dispute keeps the money
        exactly where it is. Five: escrow releases and settles into the vendor NaijaWallet.
      </figcaption>

      <p className="font-semibold mb-5 text-xs tracking-[0.18em] text-[#F7F5EC] uppercase">
        Live escrow chain
      </p>

      <svg
        viewBox="0 0 320 480"
        className="h-auto w-full"
        aria-hidden="true"
        focusable="false"
        shapeRendering="crispEdges"
      >
        {/* the money rail the parcel walks */}
        <line
          x1={RAIL_X}
          y1={NODE_CENTRES[0]}
          x2={RAIL_X}
          y2={NODE_CENTRES[3]}
          stroke="#D4FF2E"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity="0.55"
        />

        {NODE_CENTRES.map((cy, index) => {
          const isEscrow = index === 1;
          return (
            <g key={ESCROW_CHAIN[index]}>
              {/* stub from the rail into the node */}
              <line
                x1={RAIL_X + 8}
                y1={cy}
                x2={NODE_X}
                y2={cy}
                stroke="#D4FF2E"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.55"
              />

              <path
                d={steppedRect(NODE_X, cy - NODE_H / 2, NODE_W, NODE_H)}
                fill={isEscrow ? "#161616" : "#0A0A0A"}
                stroke={isEscrow ? "#D4FF2E" : "#262626"}
                strokeWidth="2"
              />

              <text
                x={NODE_X + 18}
                y={cy - 4}
                className="font-semibold"
                fontSize="13"
                letterSpacing="2"
                fill={isEscrow ? "#D4FF2E" : "#F7F5EC"}
              >
                {ESCROW_CHAIN[index].toUpperCase()}
              </text>
              <text x={NODE_X + 18} y={cy + 16} fontSize="12" fill="#8A8A82" className="font-sans">
                {NODE_CAPTIONS[index]}
              </text>
            </g>
          );
        })}

        {/* escrow node highlight + pixel padlock, on only while the money is held */}
        <g className="nd-escrow-held">
          <path
            d={steppedRect(NODE_X, NODE_CENTRES[1] - NODE_H / 2, NODE_W, NODE_H)}
            fill="none"
            stroke="#D4FF2E"
            strokeWidth="2"
          />
        </g>
        <g className="nd-escrow-lock" fill="#D4FF2E">
          <rect x="256" y="156" width="16" height="4" />
          <rect x="252" y="160" width="4" height="8" />
          <rect x="272" y="160" width="4" height="8" />
          <rect x="248" y="168" width="32" height="22" />
          <rect x="262" y="174" width="4" height="10" fill="#0A0A0A" />
        </g>

        {/* the parcel: 16-unit acid square, stepping down the rail */}
        <g className="nd-escrow-parcel">
          <rect x={RAIL_X - 8} y={NODE_CENTRES[0] - 8} width="16" height="16" fill="#D4FF2E" />
          <rect x={RAIL_X - 4} y={NODE_CENTRES[0] - 4} width="8" height="8" fill="#0A0A0A" />
        </g>
      </svg>

      <p className="mt-5 border-t border-[#262626] pt-4 text-sm leading-relaxed text-[#8A8A82]">
        The money stops at escrow. It only moves again when you say the item arrived.
      </p>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div
        aria-hidden="true"
        className="nd-halftone nd-mask-hero pointer-events-none absolute inset-0 opacity-[0.14]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-semibold text-xs tracking-[0.18em] text-[#D4FF2E] uppercase">
            Escrow on every order
          </p>

          <h1 className="font-archivo mt-6 text-5xl leading-[0.95] tracking-[-0.03em] text-[#F7F5EC] uppercase lg:text-8xl">
            Your money
            <br />
            <span className="text-[#D4FF2E]">Doesn&rsquo;t move</span>
            <br />
            until you say so.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#8A8A82]">
            Pay for anything on NaijaDeals and we hold the money. The vendor only gets paid after
            the item reaches you and you confirm it&rsquo;s what you ordered. One wallet, every
            service, nationwide.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AppLink
              to="/shop"
              className="group inline-flex items-center justify-center gap-2 rounded-sm bg-[#D4FF2E] px-7 py-3.5 text-sm font-semibold text-black transition-all duration-150 ease-linear hover:translate-y-[-2px] hover:bg-[#B8E500]"
            >
              Start shopping
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-linear group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>

            <a
              href="#vendors"
              className="inline-flex items-center justify-center rounded-sm border border-[#D4FF2E] px-7 py-3.5 text-sm font-semibold text-[#D4FF2E] transition-all duration-150 ease-linear hover:translate-y-[-2px] hover:bg-[#D4FF2E] hover:text-black"
            >
              Sell on NaijaDeals
            </a>
          </div>
        </div>

        <div className="lg:pl-6">
          <EscrowDiagram />
        </div>
      </div>
    </section>
  );
}
