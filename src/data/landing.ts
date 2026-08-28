/**
 * Landing page content.
 *
 * Every repeated block on the landing page - navigation, trust row, escrow
 * steps, ecosystem tiles, wallet copy, vendor proof and the footer - is
 * declared here and mapped over in the components, so the header, footer and
 * ecosystem grid can never drift apart.
 *
 * Money is stored as integer naira. Formatting happens at the boundary
 * (`@/lib/format`), never in the data.
 */

import {
  ArrowDownToLine,
  BadgeCheck,
  Camera,
  Globe,
  Landmark,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  /** In-page anchors keep the landing page as one scroll; routes leave it. */
  kind: "anchor" | "route";
  href: string;
  /** Section id watched by the header scroll-spy. Anchors only. */
  watch?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Shop", kind: "route", href: "/shop" },
  { label: "Ecosystem", kind: "anchor", href: "#ecosystem", watch: "ecosystem" },
  { label: "How escrow works", kind: "anchor", href: "#escrow", watch: "escrow" },
  { label: "For vendors", kind: "anchor", href: "#vendors", watch: "vendors" },
];

/* -------------------------------------------------------------------------- */
/* Trust row                                                                  */
/* -------------------------------------------------------------------------- */

export interface TrustItem {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
}

export const TRUST_ITEMS: TrustItem[] = [
  {
    id: "escrow",
    icon: ShieldCheck,
    title: "Escrow on every order",
    body: "Money held until you confirm.",
  },
  {
    id: "wallet",
    icon: Wallet,
    title: "One NaijaWallet",
    body: "Refunds land here in minutes, not weeks.",
  },
  {
    id: "vendors",
    icon: BadgeCheck,
    title: "Verified vendors",
    body: "Identity and business checked before listing.",
  },
  {
    id: "delivery",
    icon: Truck,
    title: "Nationwide delivery",
    body: "Tracked, with proof of delivery.",
  },
];

/* -------------------------------------------------------------------------- */
/* How escrow works                                                           */
/* -------------------------------------------------------------------------- */

export interface EscrowStep {
  number: string;
  title: string;
  body: string;
}

export const ESCROW_STEPS: EscrowStep[] = [
  {
    number: "01",
    title: "You pay",
    body: "Your money leaves your account and enters NaijaDeals escrow. Not the vendor's account. Ours, held for you.",
  },
  {
    number: "02",
    title: "We hold it",
    body: "The vendor sees the order is funded and ships it. They cannot touch the money.",
  },
  {
    number: "03",
    title: "It arrives",
    body: "A rider delivers. Proof of delivery is captured and timestamped.",
  },
  {
    number: "04",
    title: "You confirm",
    body: "You have 72 hours to check it. Not what you ordered? Open a dispute and the money stays exactly where it is.",
  },
  {
    number: "05",
    title: "Vendor is paid",
    body: "Escrow releases and settles into the vendor's NaijaWallet. Everybody wins.",
  },
];

/** The four nodes of the hero diagram, in order. */
export const ESCROW_CHAIN = ["Buyer", "Escrow", "Delivery", "Vendor"] as const;

/* -------------------------------------------------------------------------- */
/* Ecosystem                                                                  */
/* -------------------------------------------------------------------------- */

export type TileStatus = "live" | "soon";

export interface EcosystemTile {
  id: string;
  name: string;
  label: string;
  status: TileStatus;
  description: string;
  /** Only live services route anywhere. */
  to?: string;
}

export const ECOSYSTEM_TILES: EcosystemTile[] = [
  {
    id: "shop",
    name: "NaijaShop",
    label: "Marketplace",
    status: "live",
    description: "Thousands of vendors, one checkout.",
    to: "/shop",
  },
  {
    id: "eats",
    name: "NaijaEats",
    label: "Food delivery",
    status: "soon",
    description: "Restaurants and kitchens near you.",
  },
  {
    id: "gigs",
    name: "NaijaGigs",
    label: "Services",
    status: "soon",
    description: "Vetted artisans, cleaners, technicians.",
  },
  {
    id: "stay",
    name: "NaijaStay",
    label: "Stays & rooms",
    status: "soon",
    description: "Shortlets and hotels nationwide.",
  },
  {
    id: "drive",
    name: "NaijaDrive",
    label: "Rides",
    status: "soon",
    description: "Rides and intercity trips.",
  },
  {
    id: "send",
    name: "NaijaSend",
    label: "Shipping",
    status: "soon",
    description: "Tracked parcels nationwide.",
  },
  {
    id: "stream",
    name: "NaijaStream",
    label: "Music & video",
    status: "soon",
    description: "Nigerian music and film.",
  },
  {
    id: "agro",
    name: "NaijaAgro",
    label: "Agriculture",
    status: "soon",
    description: "Inputs, equipment, produce, logistics.",
  },
];

/* -------------------------------------------------------------------------- */
/* Wallet                                                                     */
/* -------------------------------------------------------------------------- */

export interface WalletFeature {
  id: string;
  icon: LucideIcon;
  text: string;
}

export const WALLET_FEATURES: WalletFeature[] = [
  { id: "top-up", icon: Landmark, text: "Top up by transfer, card or USSD" },
  {
    id: "refunds",
    icon: RotateCcw,
    text: "Refunds land in your wallet, not in three-to-five working days",
  },
  { id: "payout", icon: ArrowDownToLine, text: "Pay out to any Nigerian bank on request" },
];

/** Demo balance for the wallet mock, in integer naira. */
export const WALLET_BALANCE = 248500;

export interface WalletTransaction {
  id: string;
  label: string;
  meta: string;
  /** Integer naira. Positive lands in the wallet, negative leaves it. */
  amount: number;
}

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
  { id: "tx-1", label: "Escrow released", meta: "Order ND-40219, Lagos", amount: -42000 },
  { id: "tx-2", label: "Refund received", meta: "Order ND-39877, disputed", amount: 18500 },
  { id: "tx-3", label: "Wallet top up", meta: "Transfer, GTBank", amount: 120000 },
];

/* -------------------------------------------------------------------------- */
/* Vendors                                                                    */
/* -------------------------------------------------------------------------- */

export interface VendorPerk {
  id: string;
  title: string;
  body: string;
}

export const VENDOR_PERKS: VendorPerk[] = [
  {
    id: "no-migration",
    title: "No migration required",
    body: "Keep your Instagram page, your WhatsApp catalogue and your customers. Send a payment link and carry on.",
  },
  {
    id: "storefront",
    title: "Free storefront once you do volume",
    body: "Hit steady orders and we open a NaijaShop storefront for you at no cost.",
  },
  {
    id: "payouts",
    title: "Faster payouts as your record grows",
    body: "Clean delivery record, shorter settlement window. Your history does the talking.",
  },
];

export interface VendorQuote {
  id: string;
  quote: string;
  name: string;
  business: string;
  city: string;
}

export const VENDOR_QUOTES: VendorQuote[] = [
  {
    id: "q1",
    quote: "Nobody asks me “is this legit?” any more. They see escrow and they pay.",
    name: "Chidinma O.",
    business: "Ivy Hair Studio",
    city: "Lagos",
  },
  {
    id: "q2",
    quote: "I used to spend two days convincing one customer. Now the link does it for me.",
    name: "Musa A.",
    business: "Kano Tech Plug",
    city: "Kano",
  },
  {
    id: "q3",
    quote: "First-time buyers order the same day. That never happened on transfer alone.",
    name: "Blessing E.",
    business: "Sweet Crumbs Bakery",
    city: "Enugu",
  },
  {
    id: "q4",
    quote: "My money still lands. It just lands after delivery, and I sell three times more.",
    name: "Tunde B.",
    business: "Ankara & Co",
    city: "Ibadan",
  },
  {
    id: "q5",
    quote: "Escrow ended the payment arguments. Proof of delivery settles every one of them.",
    name: "Ifeoma N.",
    business: "Naija Home Store",
    city: "Abuja",
  },
  {
    id: "q6",
    quote: "Customers outside my state now buy without calling me five times first.",
    name: "Segun A.",
    business: "SoundCity Gadgets",
    city: "Port Harcourt",
  },
];

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export interface FooterLink {
  label: string;
  /** Route path or in-page anchor. */
  to: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/info/about" },
      { label: "Careers", to: "/info/careers" },
      { label: "Press", to: "/info/press" },
      { label: "Contact", to: "/info/contact" },
    ],
  },
  {
    title: "Ecosystem",
    links: ECOSYSTEM_TILES.map((tile) => ({ label: tile.name, to: tile.to ?? "#ecosystem" })),
  },
  {
    title: "For vendors",
    links: [
      { label: "Sell on NaijaDeals", to: "#vendors" },
      { label: "Vendor terms", to: "/info/terms" },
      { label: "Payouts", to: "/info/help" },
      { label: "Disputes", to: "/info/returns" },
    ],
  },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const SOCIALS: SocialLink[] = [
  { label: "NaijaDeals on the web", href: "https://naijadeals.example", icon: Globe },
  { label: "NaijaDeals on chat", href: "https://naijadeals.example/chat", icon: MessageCircle },
  { label: "NaijaDeals photos", href: "https://naijadeals.example/photos", icon: Camera },
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", to: "/info/privacy" },
  { label: "Terms", to: "/info/terms" },
  { label: "NDPR", to: "/info/privacy" },
];

export const MISSION =
  "One account, one wallet, escrow on every transaction. Your money does not reach the vendor until you confirm the item arrived.";
