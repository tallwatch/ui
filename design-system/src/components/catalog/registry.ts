import { CONTROLS } from "./registry-controls.ts";
import { DATA } from "./registry-data.ts";
import { FIELDS } from "./registry-fields.ts";
import { FOUNDATIONS } from "./registry-foundations.ts";
import { OVERLAYS } from "./registry-overlays.ts";
import { STATUS } from "./registry-status.ts";
import { SURFACES } from "./registry-surfaces.ts";

export type CatalogEntry = {
  slug: string;
  name: string;
  /** The page lead and its meta description: plain ASCII, under 160 characters. */
  purpose: string;
  /** Repo-relative files this entry documents; the coverage test reads these. */
  sources: readonly string[];
  /** When this is the right component; foundation pages have none. */
  use?: string;
  /** When another component fits better, and which one. */
  instead?: readonly { when: string; slug: string }[];
  /** The rules for using it, shown as a numbered list: two to five plain sentences. */
  practices: readonly string[];
};

const byName = (a: CatalogEntry, b: CatalogEntry) => a.name.localeCompare(b.name);

export const FOUNDATION_PAGES: readonly CatalogEntry[] = [...FOUNDATIONS].sort(byName);

export const COMPONENTS: readonly CatalogEntry[] = [
  ...CONTROLS,
  ...FIELDS,
  ...SURFACES,
  ...DATA,
  ...OVERLAYS,
  ...STATUS,
].sort(byName);

// Start here, then components A to Z: the order of the sidebar and the prev/next links.
export const CATALOG: readonly CatalogEntry[] = [...FOUNDATION_PAGES, ...COMPONENTS];

export const findEntry = (slug: string) =>
  CATALOG.find((entry) => entry.slug === slug);

export function neighbours(slug: string) {
  const i = CATALOG.findIndex((entry) => entry.slug === slug);
  return {
    prev: i > 0 ? CATALOG[i - 1] : undefined,
    next: i >= 0 && i < CATALOG.length - 1 ? CATALOG[i + 1] : undefined,
  };
}
