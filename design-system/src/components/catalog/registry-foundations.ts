import type { CatalogEntry } from "./registry.ts";

const THEME = "packages/ui/src/lib/theme.css";

export const FOUNDATIONS: CatalogEntry[] = [
  {
    slug: "colors",
    name: "Colors",
    purpose: "Tallwatch's light and dark color tokens, with swatches by role and contrast checks for common pairings.",
    sources: [THEME, "design/design-system.md"],
    practices: [
      "Use role tokens such as foreground, muted and border, never raw hex values, so both themes work with no extra code.",
      "Keep status colors for states such as up, down and degraded. Categories in charts use the chart colors.",
      "Pair every status color with a label or a shape so color never carries the meaning alone.",
      "Check text on a tinted surface against the contrast table before you ship it.",
    ],
  },
  {
    slug: "typography",
    name: "Typography",
    purpose: "Tailwind's type sizes set in Geist, from page titles to captions and code, with tabular figures so numbers line up in tables and charts.",
    sources: [THEME],
    practices: [
      "Pick classes by the text's job on the page, such as heading or caption, not by the size you want.",
      "Use tabular figures for numbers that change or line up in columns.",
      "Write in sentence case. Never set labels in all caps.",
      "Use inline code for values people copy, such as keys, URLs and commands.",
    ],
  },
  {
    slug: "elevation",
    name: "Elevation",
    purpose: "Tailwind's shadows that lift surfaces, controls, fields and overlays.",
    sources: [THEME],
    practices: [
      "Raise what people act on: surfaces, controls and overlays get a shadow, the page background stays flat.",
      "Keep shadow-md and shadow-lg for things that float above the page, such as menus and dialogs.",
      "Let each component bring its own shadow instead of adding one around it.",
    ],
  },
  {
    slug: "motion",
    name: "Motion",
    purpose: "Durations, easing curves and enter and exit animations for popups, kept short and switched off for people who prefer reduced motion.",
    sources: [THEME],
    practices: [
      "Animate only what changed state, such as a menu opening or a tab indicator moving.",
      "Keep durations under 250ms. Sheets can take 300ms because they travel further.",
      "Use shadcn's stock animate-in and animate-out classes so every popup moves the same way.",
      "Honor reduced motion: the change still happens, just without the movement.",
      "Never animate what a keyboard shortcut does. People repeat it all day and the wait adds up.",
    ],
  },
];
