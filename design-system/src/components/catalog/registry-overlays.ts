import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const OVERLAYS: CatalogEntry[] = [
  primitive("dialog", {
    name: "Dialog",
    purpose: "A centered modal for focused tasks such as adding an alert channel, with a title, a body that scrolls and a footer.",
  }),
  primitive("alert-dialog", {
    name: "Alert dialog",
    purpose: "Asks people to confirm a destructive or irreversible action, such as deleting a monitor, and says what will be lost.",
  }),
  primitive("sheet", {
    name: "Sheet",
    purpose: "A panel that slides in from the edge of the screen: a row's detail, or, at its wide size, a form with several sections.",
  }),
  primitive("popover", {
    name: "Popover",
    purpose: "Interactive content anchored to a trigger, such as a date picker or a detail card, opened on click or on hover.",
  }),
  primitive("dropdown-menu", {
    name: "Dropdown menu",
    purpose: "A menu of actions or view options anchored to a button, with checkbox and radio items. On a phone it opens as a sheet from the bottom.",
  }),
  primitive("tooltip", {
    name: "Tooltip",
    purpose: "A short label that appears on hover or focus, such as the name of an icon button. Once one opens, the next opens at once.",
  }),
  primitive("command", {
    name: "Command",
    purpose: "A searchable list with groups, keyboard selection and shortcut hints, used as a picker or as a Cmd+K command palette. Built on cmdk.",
  }),
];
