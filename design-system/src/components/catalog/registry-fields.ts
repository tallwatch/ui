import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const FIELDS: CatalogEntry[] = [
  primitive("input", {
    name: "Input",
    purpose: "Single-line text entry with invalid and disabled states, and 16px text on touch screens so iOS never zooms.",
  }),
  primitive("textarea", {
    name: "Textarea",
    purpose: "Multi-line text entry that grows with its content, with a monospace mode for request bodies and templates.",
  }),
  primitive("input-group", {
    name: "Input group",
    purpose: "A text input with an icon, unit, prefix or button inside the same field, such as a URL scheme or a seconds suffix.",
  }),
  primitive("input-otp", {
    name: "Input OTP",
    purpose: "One box per digit for a one-time code, such as the 6 digits from an authenticator app, with paste and autofill.",
  }),
  primitive("field", {
    name: "Field",
    purpose: "Lays out a label, control, description and error as one form row, with field sets for groups of related fields.",
  }),
  primitive("label", {
    name: "Label",
    purpose: "Names a form control that sits outside a field row. Clicking the label focuses or toggles the control.",
  }),
  primitive("select", {
    name: "Select",
    purpose: "Picks one value from a list in a popup, at full width in forms or compact in toolbars. Built on Base UI.",
  }),
  primitive("combobox", {
    name: "Combobox",
    purpose: "A select you can search, a multi-select with removable chips, and a free-form tag input. Built on Base UI.",
  }),
  primitive("calendar", {
    name: "Calendar",
    purpose: "A single-date picker, opened from a date field or shown inline when the page is about dates. Built on React DayPicker.",
  }),
];
