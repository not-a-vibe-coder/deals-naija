/**
 * Site-level content: the ecosystem map, navigation, footer and the long-form
 * pages behind the footer links. Kept as data so the header, mobile drawer,
 * footer and ecosystem page can never drift apart.
 */

export type ServiceStatus = "available" | "soon";

export interface EcosystemService {
  id: string;
  name: string;
  label: string;
  status: ServiceStatus;
  description: string;
  /** Only the available service routes anywhere. */
  to?: string;
}

export const ECOSYSTEM: EcosystemService[] = [
  {
    id: "shop",
    name: "NaijaShop",
    label: "Marketplace",
    status: "available",
    description: "Thousands of vendors, one checkout, escrow on every order.",
    to: "/shop",
  },
  {
    id: "eats",
    name: "NaijaEats",
    label: "Food delivery",
    status: "soon",
    description: "Restaurants and kitchens near you, delivered hot.",
  },
  {
    id: "gigs",
    name: "NaijaGigs",
    label: "Services",
    status: "soon",
    description: "Book vetted artisans, cleaners and technicians.",
  },
  {
    id: "stay",
    name: "NaijaStay",
    label: "Stays & rooms",
    status: "soon",
    description: "Shortlets, hotels and rooms across the country.",
  },
  {
    id: "drive",
    name: "NaijaDrive",
    label: "Rides",
    status: "soon",
    description: "Rides and intercity trips on the same wallet.",
  },
  {
    id: "send",
    name: "NaijaSend",
    label: "Shipping",
    status: "soon",
    description: "Send parcels nationwide with tracked delivery.",
  },
  {
    id: "stream",
    name: "NaijaStream",
    label: "Music & video",
    status: "soon",
    description: "Nigerian music and film, included with your account.",
  },
];

/** Account / utility destinations. Shared by the header menu and mobile drawer. */
export interface AccountLink {
  label: string;
  to: string;
  icon:
    | "home"
    | "cart"
    | "ecosystem"
    | "orders"
    | "wallet"
    | "account"
    | "aura"
    | "bell"
    | "settings"
    | "login";
  description?: string;
}

export const PRIMARY_NAV: AccountLink[] = [
  { label: "Home", to: "/", icon: "home" },
  { label: "Ecosystem", to: "/ecosystem", icon: "ecosystem" },
  { label: "Orders", to: "/orders", icon: "orders" },
  { label: "Wallet", to: "/wallet", icon: "wallet" },
];

export const ACCOUNT_NAV: AccountLink[] = [
  { label: "Account", to: "/account", icon: "account", description: "Profile and addresses" },
  { label: "Orders", to: "/orders", icon: "orders", description: "Track and return items" },
  { label: "Wallet", to: "/wallet", icon: "wallet", description: "Balance and payouts" },
  { label: "Aura", to: "/aura", icon: "aura", description: "Your shopping assistant" },
  {
    label: "Notifications",
    to: "/notifications",
    icon: "bell",
    description: "Deals and order updates",
  },
  { label: "Settings", to: "/settings", icon: "settings", description: "Preferences and privacy" },
];

export interface FooterGroup {
  title: string;
  links: { label: string; to: string }[];
}

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About NaijaDeals", to: "/info/about" },
      { label: "Careers", to: "/info/careers" },
      { label: "Contact us", to: "/info/contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Help centre", to: "/info/help" },
      { label: "Track an order", to: "/track-order" },
      { label: "Returns & refunds", to: "/info/returns" },
      { label: "Buyer protection", to: "/info/buyer-protection" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", to: "/info/terms" },
      { label: "Privacy policy", to: "/info/privacy" },
      { label: "Cookie policy", to: "/info/cookies" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "NaijaDeals on Instagram", short: "Instagram", href: "https://instagram.com" },
  { label: "NaijaDeals on X", short: "X", href: "https://x.com" },
  { label: "NaijaDeals on Facebook", short: "Facebook", href: "https://facebook.com" },
  { label: "NaijaDeals on YouTube", short: "YouTube", href: "https://youtube.com" },
];

export const ECOSYSTEM_STATEMENT =
  "One account. One ecosystem. Multiple services: shop, eat, book and send, all in one app.";

/* -------------------------------------------------------------------------- */
/* Long-form pages behind the footer links                                     */
/* -------------------------------------------------------------------------- */

export interface InfoPage {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export const INFO_PAGES: Record<string, InfoPage> = {
  about: {
    slug: "about",
    title: "About NaijaDeals",
    intro:
      "NaijaDeals is a Nigerian multi-vendor marketplace built around one account and one wallet, so shopping, eating, booking and sending never mean starting over somewhere else.",
    sections: [
      {
        heading: "What we are building",
        body: [
          "NaijaShop is the first service in the NaijaDeals ecosystem: a marketplace where verified vendors list to a shared catalogue, and buyers pay in naira through escrow that only releases on delivery.",
          "The rest of the ecosystem - NaijaEats, NaijaGigs, NaijaStay, NaijaDrive, NaijaSend and NaijaStream - is in build. Each one will share the same account, wallet and support desk rather than living as a separate app.",
        ],
      },
      {
        heading: "How vendors join",
        body: [
          "Vendors are verified before their first listing goes live: business registration, a settlement account and a returns address. Ratings shown on a product page come from confirmed orders only.",
          "Age-restricted categories carry extra checks. Spirits, for example, are listed by licensed vendors and marked 18+ throughout the site.",
        ],
      },
    ],
  },
  careers: {
    slug: "careers",
    title: "Careers",
    intro:
      "We are a small team building marketplace infrastructure for Nigeria. Engineering, operations, vendor success and support roles open as the ecosystem expands.",
    sections: [
      {
        heading: "How we hire",
        body: [
          "Every role runs the same way: a short conversation, a paid practical exercise close to real work, and a final panel. No unpaid take-homes and no all-day interview loops.",
          "Roles are Lagos-based with remote-friendly arrangements for engineering. We list openings here and on our social channels first.",
        ],
      },
      {
        heading: "Open roles",
        body: [
          "There are no live openings at the moment. Send us a note through the contact page and we will keep it on file for the next round.",
        ],
      },
    ],
  },
  press: {
    slug: "press",
    title: "Press",
    intro:
      "Media enquiries, brand assets and the short version of what NaijaDeals is building for Nigerian commerce.",
    sections: [
      {
        heading: "The short version",
        body: [
          "NaijaDeals is a Nigerian commerce and services platform built on one account, one wallet and escrow on every transaction. Money is held until the buyer confirms the item arrived.",
          "NaijaShop, the marketplace, is live. Food, services, stays, rides, logistics, streaming and agriculture are in build on the same wallet and the same escrow rails.",
        ],
      },
      {
        heading: "Talk to us",
        body: [
          "Press and partnerships: press@naijadeals.example. We answer media enquiries within two working days.",
          "Brand assets, including the pixel spark mark and the wordmark, are supplied on request. Please do not recolour or redraw either.",
        ],
      },
    ],
  },
  contact: {
    slug: "contact",
    title: "Contact us",
    intro:
      "Support runs Monday to Saturday, 8am to 8pm WAT. Order issues are usually answered same day.",
    sections: [
      {
        heading: "Reach support",
        body: [
          "Email support@naijadeals.example for order, refund and vendor questions. Include your order number so we can pull it up straight away.",
          "For anything urgent on an in-transit order, open the order in Orders and use Report an issue - it routes to the courier and the vendor at the same time.",
        ],
      },
      {
        heading: "Business and press",
        body: [
          "Vendor onboarding: vendors@naijadeals.example. Press and partnerships: press@naijadeals.example.",
        ],
      },
    ],
  },
  help: {
    slug: "help",
    title: "Help centre",
    intro:
      "Answers to what people ask most, from payment methods to what happens when a delivery is late.",
    sections: [
      {
        heading: "Payments",
        body: [
          "You can pay by card, bank transfer, USSD or your NaijaDeals wallet balance. All prices are shown and charged in naira.",
          "Payment sits in escrow until you confirm delivery, or until the confirmation window closes. Nothing reaches the vendor before that.",
        ],
      },
      {
        heading: "Delivery",
        body: [
          "Delivery windows are set per vendor and shown on the product page before you add to cart. Lagos and Abuja orders typically arrive in one to three working days.",
          "If a delivery misses its window by more than 48 hours you can cancel from Orders for a full refund to your wallet or original payment method.",
        ],
      },
      {
        heading: "Accounts",
        body: [
          "One account covers every NaijaDeals service. Changing your phone number or email in Settings updates it everywhere, including future services.",
        ],
      },
    ],
  },
  returns: {
    slug: "returns",
    title: "Returns & refunds",
    intro: "Seven days to return most items, counted from the day the order is delivered.",
    sections: [
      {
        heading: "What can be returned",
        body: [
          "Items in their original condition and packaging can be returned within seven days. Electronics must include all accessories and the sealed warranty card.",
          "For hygiene and safety reasons, opened beauty products, underwear, baby feeding teats and alcohol cannot be returned unless the item arrived faulty or wrong.",
        ],
      },
      {
        heading: "How refunds are paid",
        body: [
          "Approved refunds land in your NaijaDeals wallet within 24 hours of the item being received back, or return to your original payment method in three to five working days if you prefer.",
          "Return pickup is free when the item is faulty, damaged or not what was ordered. Change-of-mind returns carry the courier fee.",
        ],
      },
    ],
  },
  "buyer-protection": {
    slug: "buyer-protection",
    title: "Buyer protection",
    intro:
      "Every order on NaijaShop is escrow protected. The vendor is paid after you have the item, not before.",
    sections: [
      {
        heading: "How escrow works",
        body: [
          "Your payment is held by NaijaDeals from checkout until delivery is confirmed. If the order never arrives, or arrives wrong, the money returns to you rather than the vendor.",
          "Confirmation happens when you mark the order received, or automatically 48 hours after a courier-confirmed delivery if you take no action.",
        ],
      },
      {
        heading: "Disputes",
        body: [
          "Open a dispute from Orders within seven days of delivery. Support reviews photos, courier records and vendor response, and the escrow balance stays frozen while a dispute is open.",
          "Vendors who lose repeated disputes are suspended from the marketplace.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of service",
    intro:
      "These terms govern your use of NaijaDeals and the services in the NaijaDeals ecosystem. This is placeholder text for a demonstration build and is not legal advice.",
    sections: [
      {
        heading: "Using the marketplace",
        body: [
          "You need an account to place an order. You are responsible for keeping your login details secure and for activity carried out under your account.",
          "Listings are supplied by independent vendors. NaijaDeals verifies vendors and operates escrow, but the vendor is the seller of record for each item.",
        ],
      },
      {
        heading: "Age-restricted items",
        body: [
          "Alcohol and other restricted categories are sold only to buyers aged 18 and over, and only by licensed vendors. Age is confirmed at delivery and orders may be refused.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update these terms as the ecosystem expands. Material changes are announced in the app and by email at least 14 days before they take effect.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    intro:
      "How NaijaDeals collects, uses and protects your data. This is placeholder text for a demonstration build.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "Account details you give us (name, phone number, email, delivery addresses), order history, and technical data such as device type and approximate location for fraud checks.",
          "Payment card details are handled by our payment processor and never stored on NaijaDeals servers.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "To process orders, run escrow and settle vendors, to provide support, and - where you have consented - to send you deals and campaign emails.",
          "You can withdraw newsletter consent at any time from Settings or the unsubscribe link in any email we send.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can request a copy of your data, correct it, or ask us to delete your account. Requests are answered within 30 days under the Nigeria Data Protection Act.",
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie policy",
    intro:
      "What we store in your browser and why. This is placeholder text for a demonstration build.",
    sections: [
      {
        heading: "Essential cookies",
        body: [
          "These keep you signed in, remember your cart between visits, and protect checkout against fraud. The site does not work without them.",
        ],
      },
      {
        heading: "Analytics and preferences",
        body: [
          "Optional cookies help us see which parts of the marketplace people actually use, and remember choices such as your default category view. You can turn these off in Settings without losing your cart.",
        ],
      },
    ],
  },
};

export const INFO_SLUGS = Object.keys(INFO_PAGES);
