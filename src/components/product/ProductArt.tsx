import { cn } from "@/lib/utils";

/**
 * Catalogue imagery.
 *
 * The marketplace has no photo pipeline yet, so every product renders a flat
 * vector illustration on a consistent studio backdrop. Keeping these as vectors
 * (rather than grey boxes or stock photos) gives the grid one cropping rule,
 * one background treatment, and predictable weight at any card size.
 *
 * Swapping in real photography later means replacing <ProductArt> with an
 * <img> inside the same square container - nothing else in the grid changes.
 */

export type ArtKey =
  | "earbuds"
  | "powerbank"
  | "shirt"
  | "fan"
  | "neckband"
  | "watch"
  | "dress"
  | "sneaker"
  | "blender"
  | "bedding"
  | "bottle"
  | "earrings"
  | "babybottle"
  | "laptop"
  | "lotion"
  | "serum"
  | "top"
  | "tv"
  | "phone";

const INK = "#2C312E";
const STEEL = "#5B6560";
const MIST = "#C8D0CB";
const CLOUD = "#E8EDE9";
const PAPER = "#FFFFFF";
const FOREST = "#155C36";
const SPARK = "#F5C518";
const CLAY = "#C0603C";
const PLUM = "#7A4B63";
const SKY = "#7FA8C4";

const ART: Record<ArtKey, React.ReactNode> = {
  earbuds: (
    <>
      <rect
        x="18"
        y="52"
        width="46"
        height="34"
        rx="12"
        fill={PAPER}
        stroke={MIST}
        strokeWidth="2"
      />
      <rect x="18" y="52" width="46" height="8" rx="4" fill={CLOUD} />
      <circle cx="41" cy="72" r="4" fill={MIST} />
      <path
        d="M74 34c9 0 15 7 15 16s-6 15-13 15-11-5-11-11c0-4 2-6 2-10s-2-6-2-10Z"
        fill={PAPER}
        stroke={STEEL}
        strokeWidth="2"
      />
      <path
        d="M77 60c3 6 2 14-1 20-2 5-8 6-10 2-2-5 1-9 3-13"
        fill="none"
        stroke={STEEL}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="79" cy="47" r="5" fill={FOREST} />
      <path
        d="M92 30c5 0 9 4 9 10"
        stroke={MIST}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  powerbank: (
    <>
      <rect x="34" y="20" width="52" height="82" rx="12" fill={INK} />
      <rect x="39" y="25" width="42" height="72" rx="8" fill="#3B423E" />
      <rect x="46" y="34" width="28" height="4" rx="2" fill={SPARK} />
      <rect x="46" y="42" width="28" height="4" rx="2" fill={SPARK} />
      <rect x="46" y="50" width="28" height="4" rx="2" fill={SPARK} opacity="0.55" />
      <rect x="46" y="58" width="28" height="4" rx="2" fill={STEEL} />
      <rect
        x="50"
        y="76"
        width="20"
        height="9"
        rx="3"
        fill="#1E2320"
        stroke={STEEL}
        strokeWidth="1.5"
      />
      <path d="M62 10l-8 12h6l-4 10 12-14h-7l5-8Z" fill={SPARK} />
    </>
  ),
  shirt: (
    <>
      <path
        d="M46 24 60 32 74 24l18 9c4 2 5 6 4 10l-4 12-10-3v42c0 3-2 5-5 5H53c-3 0-5-2-5-5V62l-10 3-4-12c-1-4 0-8 4-10Z"
        fill={FOREST}
      />
      <path d="M46 24 60 32 74 24l-6-6H52Z" fill={PAPER} opacity="0.85" />
      <g fill={SPARK} opacity="0.9">
        <circle cx="56" cy="60" r="3.5" />
        <circle cx="72" cy="52" r="3.5" />
        <circle cx="80" cy="74" r="3.5" />
        <circle cx="50" cy="82" r="3.5" />
        <circle cx="66" cy="88" r="3.5" />
        <circle cx="64" cy="70" r="3.5" />
      </g>
      <path d="M60 34v58" stroke={PAPER} strokeWidth="2" opacity="0.5" />
    </>
  ),
  fan: (
    <>
      <rect x="55" y="70" width="10" height="28" fill={STEEL} />
      <ellipse cx="60" cy="102" rx="26" ry="6" fill={MIST} />
      <circle cx="60" cy="46" r="34" fill={CLOUD} stroke={STEEL} strokeWidth="2" />
      <circle cx="60" cy="46" r="25" fill="none" stroke={MIST} strokeWidth="2" />
      <circle cx="60" cy="46" r="15" fill="none" stroke={MIST} strokeWidth="2" />
      <g fill={PAPER} stroke={STEEL} strokeWidth="1.5">
        <path d="M60 46c0-14 8-22 16-20 5 2 4 12-4 18-6 5-12 6-12 2Z" />
        <path d="M60 46c12 7 14 18 9 24-4 4-12-2-13-11-1-7 1-13 4-13Z" />
        <path d="M60 46c-12 7-23 3-25-4-1-6 8-11 16-7 6 3 11 8 9 11Z" />
      </g>
      <circle cx="60" cy="46" r="6" fill={FOREST} />
    </>
  ),
  neckband: (
    <>
      <path
        d="M32 32c0 34 12 50 28 50s28-16 28-50"
        fill="none"
        stroke={FOREST}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <rect x="24" y="26" width="16" height="26" rx="7" fill={INK} />
      <rect x="80" y="26" width="16" height="26" rx="7" fill={INK} />
      <circle cx="32" cy="34" r="3" fill={SPARK} />
      <path
        d="M30 54c-2 10-1 20 2 26"
        stroke={INK}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M90 54c2 10 1 20-2 26"
        stroke={INK}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="34" cy="84" r="7" fill={INK} />
      <circle cx="86" cy="84" r="7" fill={INK} />
    </>
  ),
  watch: (
    <>
      <rect x="48" y="8" width="24" height="30" rx="8" fill={STEEL} />
      <rect x="48" y="82" width="24" height="30" rx="8" fill={STEEL} />
      <rect x="34" y="30" width="52" height="60" rx="16" fill={INK} />
      <rect x="39" y="35" width="42" height="50" rx="12" fill="#0E1512" />
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fill={PAPER}
        fontSize="15"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        08:24
      </text>
      <rect x="47" y="63" width="26" height="4" rx="2" fill={STEEL} />
      <rect x="47" y="63" width="17" height="4" rx="2" fill={SPARK} />
      <path
        d="M52 74c3-4 5-4 8 0s5 4 8 0"
        stroke={FOREST}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="86" y="48" width="4" height="12" rx="2" fill={MIST} />
    </>
  ),
  dress: (
    <>
      <path d="M46 20h28l-4 12 8 6-14 66H52L38 38l8-6Z" fill={PLUM} />
      <path d="M46 20 60 30 74 20l-6-6H52Z" fill={PAPER} opacity="0.8" />
      <path d="M42 56h36" stroke={SPARK} strokeWidth="4" />
      <g fill={SPARK} opacity="0.85">
        <circle cx="54" cy="70" r="3" />
        <circle cx="68" cy="78" r="3" />
        <circle cx="58" cy="90" r="3" />
      </g>
      <path d="M38 38 24 46M82 38l14 8" stroke={PLUM} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  sneaker: (
    <>
      <path
        d="M18 76c0-8 4-14 10-18l14-10 8 8 10-6 6 8 14 4c10 3 18 8 20 16 1 6-3 10-10 10H26c-5 0-8-4-8-12Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M16 88h86c0 6-4 10-10 10H26c-6 0-10-4-10-10Z" fill={FOREST} />
      <path
        d="M44 50l8 8M54 44l7 9M64 40l6 9"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M74 62c8 2 14 6 18 12"
        stroke={SPARK}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
  blender: (
    <>
      <path d="M40 16h40l-5 56H45Z" fill={CLOUD} stroke={STEEL} strokeWidth="2" />
      <rect x="38" y="12" width="44" height="8" rx="2" fill={STEEL} />
      <path d="M46 44h28l-2 22H48Z" fill={SPARK} opacity="0.75" />
      <path d="M80 30l12 4-12 6" fill={STEEL} />
      <path d="M36 72h48c4 0 7 3 7 7v14c0 4-3 7-7 7H36c-4 0-7-3-7-7V79c0-4 3-7 7-7Z" fill={INK} />
      <circle cx="46" cy="86" r="6" fill={STEEL} />
      <rect x="60" y="82" width="22" height="4" rx="2" fill={STEEL} />
      <rect x="60" y="90" width="14" height="4" rx="2" fill={FOREST} />
    </>
  ),
  bedding: (
    <>
      <rect
        x="14"
        y="60"
        width="92"
        height="42"
        rx="10"
        fill={PAPER}
        stroke={MIST}
        strokeWidth="2"
      />
      <rect x="14" y="60" width="92" height="12" rx="6" fill={FOREST} opacity="0.15" />
      <rect
        x="22"
        y="30"
        width="52"
        height="30"
        rx="12"
        fill={CLOUD}
        stroke={MIST}
        strokeWidth="2"
      />
      <rect x="66" y="20" width="42" height="26" rx="11" fill={SPARK} opacity="0.85" />
      <path d="M24 82h72M24 92h48" stroke={MIST} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M32 40c6-4 12-4 18 0"
        stroke={MIST}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
  bottle: (
    <>
      <path
        d="M52 10h16v18l10 14c2 3 3 6 3 9v51c0 4-3 7-7 7H46c-4 0-7-3-7-7V51c0-3 1-6 3-9l10-14Z"
        fill="#8A5A22"
      />
      <path d="M52 10h16v6H52z" fill={INK} />
      <rect x="48" y="6" width="24" height="8" rx="3" fill={INK} />
      <rect x="41" y="58" width="38" height="28" rx="4" fill={CLOUD} />
      <rect x="46" y="64" width="28" height="4" rx="2" fill={FOREST} />
      <rect x="46" y="72" width="20" height="3" rx="1.5" fill={STEEL} />
      <rect x="46" y="78" width="24" height="3" rx="1.5" fill={STEEL} />
      <path d="M46 34c4 3 8 3 12 0" stroke={PAPER} strokeWidth="2" opacity="0.35" fill="none" />
    </>
  ),
  earrings: (
    <>
      <circle cx="40" cy="52" r="14" fill={CLOUD} stroke={MIST} strokeWidth="2" />
      <circle cx="80" cy="52" r="14" fill={CLOUD} stroke={MIST} strokeWidth="2" />
      <path d="M40 40l4 9 9 3-9 3-4 9-4-9-9-3 9-3Z" fill={SPARK} />
      <path d="M80 40l4 9 9 3-9 3-4 9-4-9-9-3 9-3Z" fill={SPARK} />
      <path
        d="M34 66c0 8 3 13 6 16M86 66c0 8-3 13-6 16"
        stroke={MIST}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="40" cy="88" r="5" fill={FOREST} />
      <circle cx="80" cy="88" r="5" fill={FOREST} />
    </>
  ),
  babybottle: (
    <>
      <path d="M52 8c0-4 3-6 8-6s8 2 8 6c0 5-3 7-3 12h-10c0-5-3-7-3-12Z" fill="#F2C8B8" />
      <rect x="46" y="20" width="28" height="10" rx="4" fill={SKY} />
      <path
        d="M48 30h24c4 0 7 3 7 8v56c0 5-3 8-7 8H48c-4 0-7-3-7-8V38c0-5 3-8 7-8Z"
        fill={PAPER}
        stroke={MIST}
        strokeWidth="2"
      />
      <path d="M43 66h34v30c0 4-3 6-7 6H50c-4 0-7-2-7-6Z" fill={SKY} opacity="0.4" />
      <g stroke={STEEL} strokeWidth="2" strokeLinecap="round">
        <path d="M47 46h8M47 56h8M47 66h8M47 76h8" />
      </g>
      <circle cx="90" cy="72" r="12" fill={SKY} opacity="0.35" />
    </>
  ),
  laptop: (
    <>
      <path d="M28 22h64c3 0 5 2 5 5v46H23V27c0-3 2-5 5-5Z" fill={INK} />
      <rect x="28" y="27" width="64" height="41" rx="2" fill="#1B2E44" />
      <rect x="34" y="34" width="30" height="3" rx="1.5" fill={SPARK} opacity="0.8" />
      <rect x="34" y="42" width="44" height="3" rx="1.5" fill={MIST} opacity="0.5" />
      <rect x="34" y="50" width="38" height="3" rx="1.5" fill={MIST} opacity="0.5" />
      <rect x="34" y="58" width="22" height="3" rx="1.5" fill={FOREST} />
      <path d="M12 73h96c0 8-4 12-12 12H24c-8 0-12-4-12-12Z" fill={STEEL} />
      <rect x="50" y="76" width="20" height="3" rx="1.5" fill={MIST} />
    </>
  ),
  lotion: (
    <>
      <rect x="52" y="6" width="16" height="14" rx="3" fill={STEEL} />
      <path d="M68 12h10c3 0 5 2 5 5v3h-15Z" fill={STEEL} />
      <path
        d="M44 24h32c5 0 9 4 9 9v62c0 5-4 9-9 9H44c-5 0-9-4-9-9V33c0-5 4-9 9-9Z"
        fill="#2C6FA8"
      />
      <rect x="35" y="46" width="50" height="34" fill={PAPER} />
      <rect x="42" y="54" width="30" height="5" rx="2.5" fill="#2C6FA8" />
      <rect x="42" y="64" width="20" height="4" rx="2" fill={STEEL} />
      <circle cx="76" cy="66" r="7" fill={SPARK} />
    </>
  ),
  serum: (
    <>
      <rect x="52" y="4" width="16" height="20" rx="4" fill={INK} />
      <rect x="55" y="24" width="10" height="8" fill={STEEL} />
      <path
        d="M42 32h36c3 0 5 2 5 5v58c0 4-3 7-7 7H44c-4 0-7-3-7-7V37c0-3 2-5 5-5Z"
        fill="#D8862F"
        opacity="0.9"
      />
      <path d="M37 60h46v35c0 4-3 7-7 7H44c-4 0-7-3-7-7Z" fill="#C4741F" opacity="0.6" />
      <rect x="44" y="46" width="32" height="22" rx="3" fill={PAPER} opacity="0.92" />
      <text
        x="60"
        y="58"
        textAnchor="middle"
        fill={INK}
        fontSize="11"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        VIT C
      </text>
      <path d="M60 62l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill={SPARK} />
    </>
  ),
  top: (
    <>
      <path d="M44 24h32l16 10-8 16-8-3v25c0 3-2 5-5 5H49c-3 0-5-2-5-5V47l-8 3-8-16Z" fill={CLAY} />
      <path d="M44 24 60 32 76 24l-6-6H50Z" fill={PAPER} opacity="0.75" />
      <g stroke={PAPER} strokeWidth="1.5" opacity="0.4">
        <path d="M50 40v37M56 38v39M62 38v39M68 38v39M74 40v37" />
      </g>
      <path d="M46 84h28" stroke={SPARK} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  tv: (
    <>
      <rect x="8" y="18" width="104" height="62" rx="5" fill={INK} />
      <rect x="12" y="22" width="96" height="54" rx="2" fill="#14313F" />
      <path d="M12 22h96v54H12Z" fill="url(#tvglow)" opacity="0.55" />
      <circle cx="60" cy="49" r="13" fill={PAPER} opacity="0.9" />
      <path d="M56 42l12 7-12 7Z" fill={FOREST} />
      <rect x="52" y="80" width="16" height="12" fill={STEEL} />
      <rect x="34" y="92" width="52" height="6" rx="3" fill={STEEL} />
      <defs>
        <linearGradient id="tvglow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={SPARK} stopOpacity="0.5" />
          <stop offset="60%" stopColor="#14313F" stopOpacity="0" />
        </linearGradient>
      </defs>
    </>
  ),
  phone: (
    <>
      <rect x="36" y="6" width="48" height="100" rx="12" fill={INK} />
      <rect x="40" y="10" width="40" height="92" rx="9" fill="#12333D" />
      <rect x="52" y="13" width="16" height="4" rx="2" fill={INK} />
      <rect x="46" y="26" width="28" height="20" rx="4" fill={SPARK} opacity="0.85" />
      <rect x="46" y="52" width="28" height="3" rx="1.5" fill={MIST} opacity="0.6" />
      <rect x="46" y="60" width="20" height="3" rx="1.5" fill={MIST} opacity="0.6" />
      <g fill={FOREST}>
        <rect x="46" y="72" width="12" height="12" rx="3" />
        <rect x="62" y="72" width="12" height="12" rx="3" />
      </g>
      <rect x="52" y="92" width="16" height="3" rx="1.5" fill={MIST} opacity="0.5" />
    </>
  ),
};

/** Background tints, keyed off category, so a rail reads as one department. */
const ART_TINT: Record<string, string> = {
  electronics: "oklch(0.955 0.018 230)",
  fashion: "oklch(0.958 0.02 40)",
  home: "oklch(0.957 0.018 150)",
  drinks: "oklch(0.955 0.022 80)",
  jewelry: "oklch(0.957 0.018 320)",
  kids: "oklch(0.958 0.022 200)",
  beauty: "oklch(0.958 0.02 15)",
};

export function ProductArt({
  art,
  category,
  className,
}: {
  art: ArtKey;
  category: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      style={{ backgroundColor: ART_TINT[category] ?? "oklch(0.962 0.008 120)" }}
    >
      {/* Soft contact shadow so every product sits on the same ground plane. */}
      <ellipse cx="60" cy="106" rx="34" ry="5" fill={INK} opacity="0.08" />
      {ART[art]}
    </svg>
  );
}
