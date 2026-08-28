/** Naira formatting. Prices are integer naira everywhere in the catalogue. */

const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const nairaWithKoboFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** "₦18,500" - the default for prices in cards, rails and the cart. */
export function naira(amount: number): string {
  return nairaFormatter.format(amount);
}

/** "₦0.00" - for wallet balances, where kobo precision is expected. */
export function nairaExact(amount: number): string {
  return nairaWithKoboFormatter.format(amount);
}

/** "1.3k" for review counts, so metadata rows stay narrow. */
export function compactCount(value: number): string {
  if (value < 1000) return String(value);
  return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}
