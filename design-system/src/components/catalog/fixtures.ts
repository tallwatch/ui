
// One made-up shop, Harbor & Pine, in every example: the same one demo.tallwatch.com shows.
const REGIONS = ["fra1", "iad1", "hil1", "sgp1", "syd1", "gru1"] as const;

export const MONITORS = [
  "Storefront",
  "Checkout API",
  "Product search",
  "Order queue worker",
  "Image CDN",
] as const;

export const LONG_NAME =
  "Checkout API behind the Frankfurt load balancer, with gift cards and discount codes";

const REGION_LABELS: Record<(typeof REGIONS)[number], string> = {
  fra1: "Frankfurt",
  iad1: "Ashburn",
  hil1: "Hillsboro",
  sgp1: "Singapore",
  syd1: "Sydney",
  gru1: "São Paulo",
};
export const REGION_OPTIONS = REGIONS.map((value) => ({ value, label: REGION_LABELS[value] }));

// Every value of a variant, in the order the demo shows them. The record makes
// a variant added to the primitive fail the typecheck until it is listed here.
export const keysOf = <K extends string>(map: Record<K, unknown>) => Object.keys(map) as K[];
