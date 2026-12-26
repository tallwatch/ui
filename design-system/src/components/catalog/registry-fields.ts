import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const FIELDS: CatalogEntry[] = [
  primitive("input", {
    name: "Input",
    purpose: "Single-line text entry with invalid and disabled states, and 16px text on touch screens so iOS never zooms.",
    use: "One line of free text, such as a name, a URL or a number.",
    instead: [
      { when: "For more than one line", slug: "textarea" },
      { when: "For a unit, an icon or a button inside the field", slug: "input-group" },
      { when: "For a one-time code", slug: "input-otp" },
      { when: "For a value from a known list", slug: "select" },
    ],
    practices: [
      "Set the length limit the API accepts, and state any minimum in the description, never in the placeholder.",
      "Mark an invalid value on the input and its field, so the label turns red as well.",
      "When the server may refuse a value, make the input read-only while it checks, so it keeps focus.",
      "Keep the large size for a page with one short form, such as sign-in, next to a large button.",
    ],
  }),
  primitive("textarea", {
    name: "Textarea",
    purpose: "Multi-line text entry that grows with its content, with a monospace mode for request bodies and templates.",
    use: "Text that runs to several lines, such as a note, a request body or a template.",
    instead: [
      { when: "For one line", slug: "input" },
      { when: "To show code people only read", slug: "code-block" },
    ],
    practices: [
      "Set the starting height to the length people usually write.",
      "Set a character limit that matches what the API accepts.",
      "For code and templates, use the monospace mode and turn off spell check and autocorrect.",
    ],
  }),
  primitive("input-group", {
    name: "Input group",
    purpose: "A text input with an icon, unit, prefix or button inside the same field, such as a URL scheme or a seconds suffix.",
    use: "One line of text that needs a unit, a fixed prefix, an icon or a small button in the same field.",
    instead: [
      { when: "For plain text", slug: "input" },
      { when: "For a choice beside a field", slug: "select" },
    ],
    practices: [
      "Put units and fixed prefixes in an addon, never in the placeholder.",
      "Keep addons short: an icon, a unit or one small button.",
      "Use a button addon only for an action on the value, such as copy or reveal.",
      "Mark the input as invalid and the whole group shows the error.",
    ],
  }),
  primitive("input-otp", {
    name: "Input OTP",
    purpose: "One box per digit for a one-time code, such as the 6 digits from an authenticator app, with paste and autofill.",
    use: "A short one-time code that a person types, such as six digits from an authenticator app.",
    instead: [
      { when: "For an API key, a password or a backup code", slug: "input" },
      { when: "To show a code people copy", slug: "copy-button" },
    ],
    practices: [
      "Split six digits into two groups of three, the way authenticator apps show them.",
      "Send the code once the last digit is in, and keep the button for trying again.",
      "After a refused code, empty the boxes and say why under them.",
      "While a code is checked, make the field read-only instead of disabled, so it keeps the focus.",
    ],
  }),
  primitive("field", {
    name: "Field",
    purpose: "Lays out a label, control, description and error as one form row, with field sets for groups of related fields.",
    use: "Every control in a form: it ties the label, the description and the error to the control.",
    instead: [
      { when: "For one setting per row on a settings page", slug: "settings-row" },
      { when: "For a control that stands alone", slug: "label" },
    ],
    practices: [
      "Give every control a visible label. Use an accessible name only when no label fits.",
      "Use the description for what the value is for, and the error for how to fix it. A failed request is a toast or an alert.",
      "Show the error once people leave the field, and clear it as soon as the value is valid.",
      "Group related fields in a field set with a legend. In a wide form, set the legend beside the fields with the aside layout.",
      "Put the description or error below the control, inside the field. The field links it, so screen readers read both.",
    ],
  }),
  primitive("label", {
    name: "Label",
    purpose: "Names a form control that sits outside a field row. Clicking the label focuses or toggles the control.",
    use: "A control that stands alone, outside a form row.",
    instead: [
      { when: "Inside a form", slug: "field" },
      { when: "For one setting per row", slug: "settings-row" },
    ],
    practices: [
      "Keep it visible. A placeholder is not a label.",
      "Write labels in sentence case, without a trailing colon.",
      "Link the label to its control so clicking it acts on the control.",
    ],
  }),
  primitive("select", {
    name: "Select",
    purpose: "Picks one value from a list in a popup, at full width in forms or compact in toolbars. Built on Base UI.",
    use: "One value from a list that people know, in a form, a toolbar or a panel header.",
    instead: [
      { when: "When people need to search the list, or pick several", slug: "combobox" },
      { when: "For two to five short options in a form", slug: "toggle-group" },
      { when: "For a list of actions", slug: "dropdown-menu" },
    ],
    practices: [
      "Show the option's label in the trigger, not its raw value.",
      "Make it full width in forms, and use the small size only in toolbars and panel headers.",
      "Link it to its label. With no visible label, give it a name that includes the row it changes.",
      "Beside an option the plan does not include, name the plan that unlocks it.",
    ],
  }),
  primitive("combobox", {
    name: "Combobox",
    purpose: "A select you can search, a multi-select with removable chips, and a free-form tag input. Built on Base UI.",
    use: "A list long enough to search, several picks from one list, or tags people type in.",
    instead: [
      { when: "For a short list", slug: "select" },
      { when: "To run a command or jump to a page", slug: "command" },
    ],
    practices: [
      "Match on every name people know the item by, not only the one shown.",
      "Always show a message when nothing matches the search.",
      "For several values, show each choice as a chip people can remove, and a button that clears them all.",
      "Give it a visible label linked to the field, including the tag input.",
    ],
  }),
  primitive("calendar", {
    name: "Calendar",
    purpose: "A single-date picker, opened from a date field or shown inline when the page is about dates. Built on React DayPicker.",
    use: "One date, such as the day a maintenance window starts.",
    instead: [
      { when: "For a preset range such as the last 7 days", slug: "select" },
      { when: "To hold it when it opens from a field", slug: "popover" },
    ],
    practices: [
      "In a form, open it from a date field in a popover. Show it inline only when the page is about dates.",
      "Disable dates people cannot pick, such as an end day before the start day, rather than rejecting them later.",
      "It picks one date. For a start and an end, use two date fields.",
    ],
  }),
];
