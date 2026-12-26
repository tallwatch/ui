import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const CONTROLS: CatalogEntry[] = [
  primitive("button", {
    name: "Button",
    purpose: "Runs an action when clicked. Eight styles, from the solid main action to a plain text link.",
    use: "Any action people start with a click: saving, opening a dialog, running a check.",
    instead: [
      { when: "To save or send something and wait for the answer", slug: "action-button" },
      { when: "To copy a value", slug: "copy-button" },
      { when: "To turn a setting on or off at once", slug: "switch" },
      { when: "To hide several actions behind one button", slug: "dropdown-menu" },
    ],
    practices: [
      "Use one default button per view, for the main action, and the secondary style in a panel's header.",
      "Give every icon-only button an accessible name, including buttons whose label hides on phones.",
      "Use the small size in toolbars and table rows so the rows stay compact.",
      "Confirm destructive actions in an alert dialog before they run.",
      "When it takes people to another page, render a link styled as a button.",
    ],
  }),
  primitive("button-group", {
    name: "Button group",
    purpose: "Joins related buttons into one control with shared edges.",
    use: "Two or three buttons that act on the same thing: previous and next, or an action with its menu.",
    instead: [
      { when: "To pick one value from a set", slug: "toggle-group" },
      { when: "For separate actions above a table", slug: "toolbar" },
      { when: "For actions on selected rows", slug: "selection-bar" },
    ],
    practices: [
      "Put the buttons directly inside the group. A wrapper around one breaks the shared edge.",
      "Keep one variant and one size across the group. Only a destructive button at the end may differ.",
      "Name the group with an accessible label when its buttons are icons.",
    ],
  }),
  primitive("action-button", {
    name: "Action button",
    purpose: "A button that shows saving, saved and failed in place while its request runs, without changing width.",
    use: "A button that sends one request people wait for: saving a form, sending a test alert, deleting something.",
    instead: [
      { when: "When nothing is sent, such as opening a dialog", slug: "button" },
      { when: "To copy a value", slug: "copy-button" },
      { when: "For a setting that saves at once", slug: "switch" },
    ],
    practices: [
      "Keep the idle, pending and done labels short. The widest one sets the button's width.",
      "Explain a failure in a toast as well. The button only says that it failed.",
      "Leave it enabled while pending: it ignores extra clicks itself and keeps focus where it was.",
      "In an edit form, call it Save changes, disable it until something changes, and say beside it what is missing.",
    ],
  }),
  primitive("copy-button", {
    name: "Copy button",
    purpose: "Copies a value to the clipboard and confirms it in place, then tells screen readers it was copied.",
    use: "A value people paste somewhere else, such as an API key, a URL or a webhook secret.",
    instead: [
      { when: "For a command or a payload that people also read", slug: "code-block" },
      { when: "For any other action", slug: "button" },
    ],
    practices: [
      "Put it right next to the value it copies.",
      "Do not add a toast. The button confirms the copy in place.",
      "Give an icon-only copy button an accessible name, such as Copy API key.",
      "Show a short value as the button itself, so people see what they copy.",
    ],
  }),
  primitive("toggle-group", {
    name: "Segmented control",
    purpose: "Picks one value from two to five short options, such as a time range, with a thumb that slides to the choice.",
    use: "One choice from two to five short options that all stay in view, in a form or a page header.",
    instead: [
      { when: "For more than five options, or in a panel header", slug: "select" },
      { when: "To switch between views of a page", slug: "tabs" },
      { when: "When each option needs a line of detail", slug: "radio-group" },
    ],
    practices: [
      "Keep each label to a word or two. Every segment takes the width of the longest one.",
      "Give it an accessible name, such as Time range.",
      "Use the small size in toolbars and the default size in forms.",
      "When an option is unavailable, disable it with a reason people can read.",
    ],
  }),
  primitive("checkbox", {
    name: "Checkbox",
    purpose: "Selects options or table rows independently. A select-all box shows a dash when only some rows are picked.",
    use: "A yes or no, or several picks from a list, saved together with a form. Also for selecting table rows.",
    instead: [
      { when: "For a setting that applies at once", slug: "switch" },
      { when: "For one choice from a list", slug: "radio-group" },
      { when: "For many options that need search", slug: "combobox" },
    ],
    practices: [
      "Show the mixed state on a select-all box when only some rows are picked.",
      "Give every checkbox a label people can click. In a table row, name the row it selects.",
      "Say why a disabled box is off in its description, which stays readable.",
      "For two to four options that each need a line of explanation, use cards with the whole card as the click target.",
    ],
  }),
  primitive("radio-group", {
    name: "Radio group",
    purpose: "Picks one option with every choice visible, as selection cards that carry detail such as a price, or as color swatches.",
    use: "One choice from two to four options that each carry detail, such as a plan's price, or a set of colors.",
    instead: [
      { when: "For short options with no detail", slug: "toggle-group" },
      { when: "For five options or more", slug: "select" },
      { when: "When people can pick several", slug: "checkbox" },
    ],
    practices: [
      "Show the detail people choose by, such as the price, on every card.",
      "Start with one option picked, the one most people want.",
      "Give each color swatch an accessible name, since it has no visible label.",
      "Make the whole card the click target.",
    ],
  }),
  primitive("switch", {
    name: "Switch",
    purpose: "Turns a setting on or off right away, with no save step, such as a weekly report email.",
    use: "One setting that saves the moment it changes, such as a weekly report email.",
    instead: [
      { when: "For a choice saved with a form", slug: "checkbox" },
      { when: "To pick between two named options", slug: "toggle-group" },
    ],
    practices: [
      "Flip it at once, and flip it back with a toast if the save fails.",
      "Label what it turns on, never On or Off.",
      "Disable it while the change is saving.",
      "Link it to the row's description so the description is read with it.",
    ],
  }),
  primitive("kbd", {
    name: "Kbd",
    purpose: "Shows a keyboard shortcut as keycaps, one per key, in running text, menus and tooltips.",
    use: "A keyboard shortcut shown beside the action it runs, in a menu, a tooltip or a sentence.",
    instead: [
      { when: "For a command or a value people copy", slug: "code-block" },
      { when: "For a tag or a state", slug: "badge" },
    ],
    practices: [
      "Use one keycap per key, grouped together for a shortcut.",
      "Show the keys for the viewer's platform, such as Cmd on a Mac and Ctrl elsewhere.",
      "Give a keycap that shows an icon an accessible name, such as Enter.",
      "Show shortcuts as a hint in menus and tooltips, never as the only way to reach an action.",
    ],
  }),
];
