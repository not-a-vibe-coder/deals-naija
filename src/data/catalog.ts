import type { ArtKey } from "@/components/product/ProductArt";

/**
 * Mock marketplace catalogue.
 *
 * Everything the storefront renders is derived from this file: category
 * navigation, rails, filters, the product page and the cart. Prices are stored
 * as integer naira (never floats, never dollars) and discounts are computed,
 * not hand-written, so a price edit can never disagree with its badge.
 */

export type CategoryId =
  | "electronics"
  | "fashion"
  | "home"
  | "drinks"
  | "jewelry"
  | "kids"
  | "beauty";

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
}

export const CATEGORIES: Category[] = [
  { id: "electronics", label: "Electronics", blurb: "Phones, laptops & more" },
  { id: "fashion", label: "Fashion", blurb: "New styles weekly" },
  { id: "home", label: "Home & Kitchen", blurb: "Kitchen & living essentials" },
  { id: "drinks", label: "Drinks", blurb: "Spirits & mixers, 18+" },
  { id: "jewelry", label: "Jewelry", blurb: "Everyday sparkle" },
  { id: "kids", label: "Kids & Baby", blurb: "Little people, big savings" },
  { id: "beauty", label: "Beauty", blurb: "Skin, sun & self-care" },
];

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
);

/** Rail/collection membership. A product can belong to several. */
export type Tag =
  | "flash"
  | "hot"
  | "popular"
  | "whiskey"
  | "powerbanks"
  | "budget-jewelry"
  | "kids"
  | "laptops"
  | "nivea"
  | "skin"
  | "womens-tops"
  | "bedding"
  | "tvs"
  | "phones";

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  art: ArtKey;
  /** Integer naira. */
  price: number;
  /** Integer naira. Always greater than price when present. */
  wasPrice?: number;
  rating: number;
  reviews: number;
  vendor: string;
  tags: Tag[];
  /** Shown on the product page. */
  summary: string;
  /** Age-restricted line items get an 18+ marker and a responsibility notice. */
  ageRestricted?: boolean;
  officialStore?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    category: "electronics",
    art: "earbuds",
    price: 18500,
    wasPrice: 32000,
    rating: 4.5,
    reviews: 1284,
    vendor: "SoundHub NG",
    tags: ["flash", "hot", "popular"],
    summary:
      "Active noise cancelling, 32 hours of playback with the case, and a USB-C quick charge that gives you two hours from a ten minute top-up.",
  },
  {
    id: "power-bank-20000",
    name: "Fast Charge Power Bank 20000mAh",
    category: "electronics",
    art: "powerbank",
    price: 21900,
    wasPrice: 34500,
    rating: 4.4,
    reviews: 872,
    vendor: "PowerZone",
    tags: ["flash", "hot", "powerbanks", "popular"],
    summary:
      "22.5W fast charge across three ports, with a digital readout so you always know what is left before the next outage.",
  },
  {
    id: "ankara-print-shirt",
    name: "Men's Ankara Print Shirt",
    category: "fashion",
    art: "shirt",
    price: 12500,
    wasPrice: 19000,
    rating: 4.6,
    reviews: 341,
    vendor: "Lagos Threads",
    tags: ["flash", "popular"],
    summary:
      "Tailored cotton with a hand-picked Ankara print. Cut slightly relaxed through the body so it works over a tee or on its own.",
  },
  {
    id: "standing-fan-18",
    name: "Standing Fan 18-inch",
    category: "home",
    art: "fan",
    price: 38900,
    wasPrice: 52000,
    rating: 4.3,
    reviews: 512,
    vendor: "HomePlus NG",
    tags: ["flash", "hot"],
    summary:
      "Three speeds, adjustable height and a wide oscillation sweep. Copper motor rated for long runs on generator power.",
  },
  {
    id: "sport-neckband",
    name: "Bluetooth Sport Neckband Earphones",
    category: "electronics",
    art: "neckband",
    price: 9800,
    wasPrice: 16500,
    rating: 4.2,
    reviews: 2103,
    vendor: "SoundHub NG",
    tags: ["flash", "popular"],
    summary:
      "Sweat-resistant neckband with magnetic buds and 18 hours of playback. Built for the gym and the danfo alike.",
  },
  {
    id: "smart-watch-tracker",
    name: "Smart Watch Fitness Tracker",
    category: "electronics",
    art: "watch",
    price: 24500,
    wasPrice: 41000,
    rating: 4.4,
    reviews: 1560,
    vendor: "GadgetPoint",
    tags: ["flash", "hot", "popular"],
    summary:
      "Heart rate, sleep and step tracking on a bright always-on display, with call and message alerts from your phone.",
  },
  {
    id: "kids-ankara-dress",
    name: "Kids Ankara Party Dress",
    category: "kids",
    art: "dress",
    price: 8900,
    wasPrice: 14500,
    rating: 4.7,
    reviews: 228,
    vendor: "Little Naija",
    tags: ["flash", "kids"],
    summary:
      "Lined Ankara party dress with a soft tulle underskirt. Sizes from 2 to 10 years, true to age.",
  },
  {
    id: "canvas-sneakers",
    name: "Unisex Canvas Sneakers",
    category: "fashion",
    art: "sneaker",
    price: 15900,
    wasPrice: 24000,
    rating: 4.3,
    reviews: 764,
    vendor: "Street Kicks NG",
    tags: ["flash", "popular"],
    summary:
      "Heavy cotton canvas on a vulcanised rubber sole. Breaks in fast and takes a wash without losing its shape.",
  },
  {
    id: "blender-juicer-combo",
    name: "Blender & Juicer Combo Set",
    category: "home",
    art: "blender",
    price: 34500,
    wasPrice: 49900,
    rating: 4.5,
    reviews: 439,
    vendor: "KitchenMart",
    tags: ["flash", "hot"],
    summary:
      "1200W motor with a 1.5L glass jug, dry mill and juicer attachment. Handles pepper, egusi and smoothies without complaint.",
  },
  {
    id: "duvet-set-4pc",
    name: "4-Piece Duvet & Pillowcase Set",
    category: "home",
    art: "bedding",
    price: 27900,
    wasPrice: 42000,
    rating: 4.6,
    reviews: 615,
    vendor: "Sleep Haven",
    tags: ["flash", "bedding"],
    summary:
      "Brushed microfibre duvet cover, fitted sheet and two pillowcases. Queen and king sizes, colour-fast after washing.",
  },
  {
    id: "power-bank-10000",
    name: "Slim Power Bank 10000mAh",
    category: "electronics",
    art: "powerbank",
    price: 12900,
    wasPrice: 19500,
    rating: 4.3,
    reviews: 1120,
    vendor: "PowerZone",
    tags: ["powerbanks", "hot"],
    summary:
      "Pocket-sized 10000mAh cell with USB-C in and out. Thin enough to live in a laptop sleeve permanently.",
  },
  {
    id: "power-bank-solar-30000",
    name: "Solar Power Bank 30000mAh",
    category: "electronics",
    art: "powerbank",
    price: 29500,
    wasPrice: 45000,
    rating: 4.1,
    reviews: 386,
    vendor: "PowerZone",
    tags: ["powerbanks"],
    summary:
      "Rugged 30000mAh pack with a solar top-up panel and a built-in torch. Made for travel and long power cuts.",
  },
  {
    id: "jameson-75cl",
    name: "Jameson Irish Whiskey 75cl",
    category: "drinks",
    art: "bottle",
    price: 42500,
    wasPrice: 52000,
    rating: 4.8,
    reviews: 297,
    vendor: "Naija Deals Bar",
    tags: ["whiskey", "hot"],
    ageRestricted: true,
    summary:
      "Triple-distilled Irish whiskey, smooth with a light vanilla finish. Sold and shipped by verified licensed vendors only.",
  },
  {
    id: "hennessy-vs-70cl",
    name: "Hennessy VS Cognac 70cl",
    category: "drinks",
    art: "bottle",
    price: 78000,
    wasPrice: 95000,
    rating: 4.9,
    reviews: 412,
    vendor: "Naija Deals Bar",
    tags: ["whiskey"],
    ageRestricted: true,
    summary:
      "The house VS blend, bold with toasted oak and a long finish. Sold and shipped by verified licensed vendors only.",
  },
  {
    id: "crystal-stud-earrings",
    name: "Crystal Stud Earrings",
    category: "jewelry",
    art: "earrings",
    price: 3500,
    wasPrice: 6500,
    rating: 4.4,
    reviews: 883,
    vendor: "Gilded Lagos",
    tags: ["budget-jewelry", "popular"],
    summary:
      "Cubic zirconia studs on hypoallergenic posts. Everyday sparkle that survives a full week of wear.",
  },
  {
    id: "baby-feeding-bottle-set",
    name: "Baby Feeding Bottle Set",
    category: "kids",
    art: "babybottle",
    price: 7200,
    wasPrice: 11500,
    rating: 4.6,
    reviews: 502,
    vendor: "Little Naija",
    tags: ["kids"],
    summary:
      "BPA-free anti-colic bottles in three sizes with slow and medium flow teats, plus a cleaning brush.",
  },
  {
    id: "kids-light-up-sneakers",
    name: "Kids Light-Up Sneakers",
    category: "kids",
    art: "sneaker",
    price: 11500,
    wasPrice: 18000,
    rating: 4.5,
    reviews: 331,
    vendor: "Little Naija",
    tags: ["kids", "hot"],
    summary:
      "Rechargeable LED soles with a hook-and-loop strap, so small children can put them on unaided.",
  },
  {
    id: "hp-pavilion-15",
    name: "HP Pavilion 15 Laptop, i5/8GB/512GB",
    category: "electronics",
    art: "laptop",
    price: 685000,
    wasPrice: 820000,
    rating: 4.6,
    reviews: 154,
    vendor: "TechCore NG",
    tags: ["laptops", "hot", "popular"],
    summary:
      "12th-gen Core i5 with 8GB RAM and a 512GB NVMe drive on a 15.6-inch full HD panel. One-year local warranty included.",
  },
  {
    id: "dell-inspiron-14",
    name: "Dell Inspiron 14, i3/8GB/256GB",
    category: "electronics",
    art: "laptop",
    price: 465000,
    wasPrice: 549000,
    rating: 4.4,
    reviews: 208,
    vendor: "TechCore NG",
    tags: ["laptops"],
    summary:
      "Light 14-inch chassis with a Core i3, 8GB RAM and a 256GB SSD. The sensible choice for coursework and office work.",
  },
  {
    id: "budget-notebook-116",
    name: "Budget Notebook 11.6-inch, 4GB/64GB",
    category: "electronics",
    art: "laptop",
    price: 138000,
    wasPrice: 175000,
    rating: 4.0,
    reviews: 96,
    vendor: "TechCore NG",
    tags: ["laptops"],
    summary:
      "A compact 11.6-inch notebook for browsing, documents and classes. eMMC storage with a microSD slot to expand.",
  },
  {
    id: "nivea-sun-spf50",
    name: "Nivea Sun Protect & Moisture Lotion SPF50",
    category: "beauty",
    art: "lotion",
    price: 9800,
    wasPrice: 13500,
    rating: 4.7,
    reviews: 1042,
    vendor: "Nivea Official Store",
    officialStore: true,
    tags: ["nivea", "skin", "hot"],
    summary:
      "Broad-spectrum SPF50 that absorbs without a white cast and keeps skin hydrated for hours in full sun.",
  },
  {
    id: "vitamin-c-serum",
    name: "Vitamin C Brightening Serum 30ml",
    category: "beauty",
    art: "serum",
    price: 8500,
    wasPrice: 15000,
    rating: 4.5,
    reviews: 1877,
    vendor: "Skin Love",
    tags: ["skin", "hot", "popular"],
    summary:
      "15% stabilised vitamin C with hyaluronic acid. Evens tone and fades dark spots over a few weeks of daily use.",
  },
  {
    id: "cocoa-butter-lotion",
    name: "Cocoa Butter Body Lotion 500g",
    category: "beauty",
    art: "lotion",
    price: 6900,
    wasPrice: 9800,
    rating: 4.6,
    reviews: 934,
    vendor: "Skin Love",
    tags: ["skin"],
    summary:
      "Rich cocoa butter and shea blend for dry skin. Thick enough for elbows and knees, light enough for daily use.",
  },
  {
    id: "ribbed-crop-top",
    name: "Women's Ribbed Crop Top",
    category: "fashion",
    art: "top",
    price: 6500,
    wasPrice: 10500,
    rating: 4.3,
    reviews: 611,
    vendor: "Lagos Threads",
    tags: ["womens-tops", "popular"],
    summary:
      "Stretch rib knit that holds its shape. Sits at the waist and layers cleanly under a blazer or jacket.",
  },
  {
    id: "oversized-tee-dress",
    name: "Oversized Tee Dress",
    category: "fashion",
    art: "dress",
    price: 11900,
    wasPrice: 18500,
    rating: 4.4,
    reviews: 428,
    vendor: "Lagos Threads",
    tags: ["womens-tops", "hot"],
    summary:
      "Heavyweight jersey in a relaxed cut that falls just above the knee. Dropped shoulders, side pockets.",
  },
  {
    id: "bedsheet-set-6pc",
    name: "6-Piece Bedsheet Set",
    category: "home",
    art: "bedding",
    price: 19500,
    wasPrice: 29000,
    rating: 4.5,
    reviews: 720,
    vendor: "Sleep Haven",
    tags: ["bedding", "popular"],
    summary:
      "Fitted sheet, flat sheet and four pillowcases in brushed microfibre. Deep pockets that stay put overnight.",
  },
  {
    id: "all-season-comforter",
    name: "All-Season Comforter",
    category: "home",
    art: "bedding",
    price: 32500,
    wasPrice: 46000,
    rating: 4.6,
    reviews: 288,
    vendor: "Sleep Haven",
    tags: ["bedding"],
    summary:
      "Box-stitched microfibre fill that stays warm in harmattan and breathable the rest of the year.",
  },
  {
    id: "tv-43-fhd",
    name: "43-inch Full HD Smart TV",
    category: "electronics",
    art: "tv",
    price: 235000,
    wasPrice: 289000,
    rating: 4.5,
    reviews: 342,
    vendor: "ScreenMart",
    tags: ["tvs", "hot"],
    summary:
      "43-inch full HD panel with built-in streaming apps, two HDMI inputs and a low-power mode for inverter setups.",
  },
  {
    id: "tv-55-4k",
    name: "55-inch 4K UHD Smart TV",
    category: "electronics",
    art: "tv",
    price: 429000,
    wasPrice: 520000,
    rating: 4.7,
    reviews: 196,
    vendor: "ScreenMart",
    tags: ["tvs", "popular"],
    summary:
      "55-inch 4K panel with HDR, three HDMI ports and a slim bezel that suits a wall mount or a stand.",
  },
  {
    id: "tv-32-hd",
    name: "32-inch HD LED TV",
    category: "electronics",
    art: "tv",
    price: 145000,
    wasPrice: 178000,
    rating: 4.3,
    reviews: 508,
    vendor: "ScreenMart",
    tags: ["tvs"],
    summary:
      "A 32-inch LED set for bedrooms and shops. Runs cool, sips power and takes a decoder without fuss.",
  },
  {
    id: "tecno-spark-20",
    name: "Tecno Spark 20, 128GB",
    category: "electronics",
    art: "phone",
    price: 168000,
    wasPrice: 195000,
    rating: 4.4,
    reviews: 1263,
    vendor: "MobileHub",
    tags: ["phones", "hot", "popular"],
    summary:
      "Big 6.6-inch display, 128GB storage and a 5000mAh battery that comfortably clears a full day.",
  },
  {
    id: "galaxy-a-series",
    name: "Samsung Galaxy A-Series, 128GB",
    category: "electronics",
    art: "phone",
    price: 312000,
    wasPrice: 365000,
    rating: 4.6,
    reviews: 874,
    vendor: "MobileHub",
    tags: ["phones", "popular"],
    summary:
      "AMOLED display, a dependable triple camera and four years of security updates. Dual SIM, official warranty.",
  },
  {
    id: "flagship-smartphone-pro",
    name: "Flagship Smartphone Pro, 512GB",
    category: "electronics",
    art: "phone",
    price: 1250000,
    wasPrice: 1450000,
    rating: 4.8,
    reviews: 143,
    vendor: "MobileHub",
    tags: ["phones"],
    summary:
      "512GB of storage, a telephoto camera system and all-day battery. The top of the range, with escrow protection.",
  },
];

/* -------------------------------------------------------------------------- */
/* Selectors                                                                   */
/* -------------------------------------------------------------------------- */

export function discountPercent(product: Product): number | null {
  if (!product.wasPrice || product.wasPrice <= product.price) return null;
  return Math.round(((product.wasPrice - product.price) / product.wasPrice) * 100);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function byTag(tag: Tag, limit?: number): Product[] {
  const list = PRODUCTS.filter((p) => p.tags.includes(tag));
  return limit ? list.slice(0, limit) : list;
}

export function byCategory(category: CategoryId, limit?: number): Product[] {
  const list = PRODUCTS.filter((p) => p.category === category);
  return limit ? list.slice(0, limit) : list;
}

export function byVendor(vendor: string, limit?: number): Product[] {
  const list = PRODUCTS.filter((p) => p.vendor === vendor);
  return limit ? list.slice(0, limit) : list;
}

export type SortKey = "relevance" | "price-asc" | "price-desc" | "discount" | "rating";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Most relevant" },
  { value: "discount", label: "Biggest discount" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

/**
 * The one search/filter path the whole site uses - the header form, the
 * category chips and the /shop page all funnel through here so results can
 * never drift between entry points.
 */
export function filterProducts(options: {
  query?: string;
  category?: string;
  tag?: string;
  sort?: SortKey;
}): Product[] {
  const q = options.query?.trim().toLowerCase() ?? "";
  let list = PRODUCTS.slice();

  if (options.category && options.category !== "all") {
    list = list.filter((p) => p.category === options.category);
  }

  if (options.tag) {
    list = list.filter((p) => p.tags.includes(options.tag as Tag));
  }

  if (q) {
    list = list.filter((p) =>
      [p.name, p.vendor, CATEGORY_LABEL[p.category] ?? "", p.summary]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }

  switch (options.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      list.sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0));
      break;
    default:
      break;
  }

  return list;
}

/** Suggestions for the header search dropdown. */
export function searchSuggestions(query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.vendor.toLowerCase().includes(q),
  ).slice(0, limit);
}
