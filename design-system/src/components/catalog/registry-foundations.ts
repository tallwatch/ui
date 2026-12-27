import type { CatalogEntry } from "./registry.ts";

const THEME = "packages/ui/src/lib/theme.css";

export const FOUNDATIONS: CatalogEntry[] = [
  {
    slug: "colors",
    name: "Colors",
    purpose: "Every color token by its job, with its light and dark value, and the contrast of each pairing the components use.",
    sources: [THEME, "design/design-system.md"],
  },
  {
    slug: "typography",
    name: "Typography",
    purpose: "Five text roles in Geist, from page title to caption, with tabular figures for numbers and Paper Mono for code.",
    sources: [THEME],
  },
  {
    slug: "elevation",
    name: "Elevation",
    purpose: "Four shadows and one inset, each for one kind of surface, from a button to a dialog.",
    sources: [THEME],
  },
  {
    slug: "radius",
    name: "Radius",
    purpose: "Tailwind's corner sizes, and which one goes on boxes, controls and small marks.",
    sources: [THEME],
  },
  {
    slug: "motion",
    name: "Motion",
    purpose: "Five durations and one easing curve behind every animation, and what stops for people who prefer reduced motion.",
    sources: [THEME],
  },
];
