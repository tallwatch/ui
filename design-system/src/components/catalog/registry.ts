import { GET_STARTED } from "./get-started/pages.ts";
import { CONTROLS } from "./registry-controls.ts";
import { DATA } from "./registry-data.ts";
import { FIELDS } from "./registry-fields.ts";
import { FOUNDATIONS } from "./registry-foundations.ts";
import { HOOK_PAGES } from "./registry-hooks.ts";
import { OVERLAYS } from "./registry-overlays.ts";
import { STATUS } from "./registry-status.ts";
import { SURFACES } from "./registry-surfaces.ts";

export type Page = {
  slug: string;
  name: string;
  /** The meta description, and the page lead when there is no `lead`: plain ASCII, under 160 characters. */
  purpose: string;
  lead?: string;
};

export type CatalogEntry = Page & {
  /** Repo-relative files this entry documents; the coverage test reads these. */
  sources: readonly string[];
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

export const CATALOG: readonly CatalogEntry[] = [...FOUNDATION_PAGES, ...COMPONENTS, ...HOOK_PAGES];

// Every page but the Overview, in the order of the sidebar and the prev/next links.
export const PAGES: readonly Page[] = [...GET_STARTED, ...CATALOG];

/** What a page is, in one or two words. */
export function groupOf(page: Page): string {
  if (GET_STARTED.includes(page)) return "Get started";
  if (FOUNDATION_PAGES.some(({ slug }) => slug === page.slug)) return "Foundation";
  return HOOK_PAGES.some(({ slug }) => slug === page.slug) ? "Hook" : "Component";
}

export const findPage = (slug: string) => PAGES.find((page) => page.slug === slug);

export function neighbours(slug: string) {
  const i = PAGES.findIndex((page) => page.slug === slug);
  return { prev: PAGES[i - 1], next: PAGES[i + 1] };
}
