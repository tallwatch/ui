import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const CONTROLS: CatalogEntry[] = [
  primitive("button", {
    name: "Button",
    purpose: "Runs an action when clicked. Eight styles, from the solid main action to a plain text link.",
  }),
  primitive("button-group", {
    name: "Button group",
    purpose: "Joins related buttons into one control with shared edges.",
  }),
  primitive("action-button", {
    name: "Action button",
    purpose: "A button that shows saving, saved and failed in place while its request runs, without changing width.",
  }),
  primitive("copy-button", {
    name: "Copy button",
    purpose: "Copies a value to the clipboard and confirms it in place, then tells screen readers it was copied.",
  }),
  primitive("toggle-group", {
    name: "Segmented control",
    purpose: "Picks one value from two to five short options, such as a time range, with a thumb that slides to the choice.",
  }),
  primitive("checkbox", {
    name: "Checkbox",
    purpose: "Selects options or table rows independently. A select-all box shows a dash when only some rows are picked.",
  }),
  primitive("radio-group", {
    name: "Radio group",
    purpose: "Picks one option with every choice visible, as a list or as selection cards that carry detail such as a price.",
  }),
  primitive("switch", {
    name: "Switch",
    purpose: "Turns a setting on or off right away, with no save step, such as a weekly report email.",
  }),
  primitive("kbd", {
    name: "Kbd",
    purpose: "Shows a keyboard shortcut as keycaps, one per key, in running text, menus and tooltips.",
  }),
];
