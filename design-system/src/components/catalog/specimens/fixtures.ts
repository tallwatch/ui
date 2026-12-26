
// One made-up shop, Harbor & Pine, in every example: the same one demo.tallwatch.com shows.
export const REGIONS = ["fra1", "iad1", "hil1", "sgp1", "syd1", "gru1"] as const;

export const MONITORS = [
  "Storefront",
  "Checkout API",
  "Product search",
  "Order queue worker",
  "Image CDN",
] as const;

export const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"] as const;

export const LONG_NAME =
  "Checkout API behind the Frankfurt load balancer, with gift cards and discount codes";

export const RANGE_OPTIONS = ["24h", "7d", "30d"].map((value) => ({ value, label: value }));
const REGION_LABELS: Record<(typeof REGIONS)[number], string> = {
  fra1: "Frankfurt",
  iad1: "Ashburn",
  hil1: "Hillsboro",
  sgp1: "Singapore",
  syd1: "Sydney",
  gru1: "São Paulo",
};
export const REGION_OPTIONS = REGIONS.map((value) => ({ value, label: REGION_LABELS[value] }));

// Repeatable, so the server and the browser draw the same chart.
function noise(seed: number) {
  let x = Math.imul(seed + 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 2 ** 32;
}

/** A response time near the usual one, with a slow check now and then. */
export const responseMs = (usual: number, seed: number) =>
  Math.round(usual * (0.9 + noise(seed) * 0.2) * (noise(seed + 5000) > 0.95 ? 1.4 : 1));

// Every value of a variant, in the order the demo shows them. The record makes
// a variant added to the primitive fail the typecheck until it is listed here.
export const keysOf = <K extends string>(map: Record<K, unknown>) => Object.keys(map) as K[];
