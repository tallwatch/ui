import type { Page } from "../catalog/registry.ts";

/** What fits on two lines of the share image beside a picture. */
export const OG_CAPTION_MAX = 68;

// For the pages whose description, cut at a comma, would stop in the middle of a list.
const WRITTEN: Record<string, string> = {
  "how-it-works": "What to know before you change a component or add one.",
  radius: "Tailwind's corner sizes, and what each one is for.",
  "action-button": "A button that shows saving, saved and failed in place.",
  alert: "A message that stays on the page, in five styles.",
  button: "Eight styles, from the solid main action to a plain text link.",
  calendar: "Picks a single date, in a date field or on the page.",
  combobox: "A select you can search, with one value or several.",
  "data-table": "Sorting, hidden columns, clickable rows, loading and empty states.",
  empty: "Says why a section has nothing to show, and what to do next.",
  "input-group": "A text input with an icon, unit or button inside the field.",
  kbd: "A keyboard shortcut as keycaps, one per key.",
  panel: "The default page section: a titled tray around one surface.",
  "settings-row": "One setting per row, with its control on the right.",
  sheet: "A panel that slides in from the edge of the screen.",
  spinner: "Shows that something is loading during a short wait.",
  timeline: "Events in time order, each with a marker tinted by state.",
  toolbar: "Search, filters and actions in the row above a table.",
};

/** The page's description when it fits, else up to its last clause that does. */
export function ogCaption({ slug, purpose }: Page): string {
  if (WRITTEN[slug]) return WRITTEN[slug];
  if (purpose.length <= OG_CAPTION_MAX) return purpose;
  const ends = [...purpose.matchAll(/[.,:;](?= )/g)].map(({ index }) => purpose.slice(0, index));
  return `${ends.findLast((text) => text.length < OG_CAPTION_MAX) ?? purpose}.`;
}
