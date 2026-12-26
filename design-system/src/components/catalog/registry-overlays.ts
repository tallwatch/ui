import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const OVERLAYS: CatalogEntry[] = [
  primitive("dialog", {
    name: "Dialog",
    purpose: "A centered modal for focused tasks such as adding an alert channel, with a title, a body that scrolls and a footer.",
    use: "A focused task over the page, such as creating or editing one thing.",
    instead: [
      { when: "To confirm something destructive", slug: "alert-dialog" },
      { when: "For a form with several sections, or detail beside a list", slug: "sheet" },
      { when: "For a small choice next to its button", slug: "popover" },
    ],
    practices: [
      "Keep it to one task. A form with several sections is a wide sheet or a page.",
      "Give every dialog a title, and a description unless the title says it all.",
      "Put Cancel first and the main action last in the footer.",
      "Let long content scroll inside the dialog instead of past the screen.",
      "While a request runs, block closing and disable Cancel. Once people have typed, ignore clicks outside.",
    ],
  }),
  primitive("alert-dialog", {
    name: "Alert dialog",
    purpose: "Asks people to confirm a destructive or irreversible action, such as deleting a monitor, and says what will be lost.",
    use: "Every confirmation before something is lost or cannot be undone, such as deleting a monitor.",
    instead: [
      { when: "For a form or a payment", slug: "dialog" },
      { when: "To say it worked", slug: "sonner" },
      { when: "For an action people can undo", slug: "button" },
    ],
    practices: [
      "Confirm only what loses something. Asking before every action teaches people to click through.",
      "Ask with a verb and the object, such as Delete this monitor?, and repeat them on the button and in the toast.",
      "Say what will be lost. When it is final, end with This can't be undone.",
      "Keep it open while the action runs: disable Cancel and make the confirm button an action button.",
      "Label the way out Cancel, unless the action itself is a cancellation.",
    ],
  }),
  primitive("sheet", {
    name: "Sheet",
    purpose: "A panel that slides in from the edge of the screen: a row's detail, or, at its wide size, a form with several sections.",
    use: "The detail of one row on a narrow screen, or a long form over the page, such as a monitor or an escalation policy.",
    instead: [
      { when: "For a short form or one question", slug: "dialog" },
      { when: "For a few lines about one thing", slug: "popover" },
    ],
    practices: [
      "On a wide screen, dock a row's detail next to the list instead.",
      "Open it from the right. The left edge is for navigation.",
      "Give every sheet a title, hidden visually if the layout has none.",
      "Keep the list in place behind it, so closing the sheet returns people where they were.",
      "Use the wide size only for forms. Keep its header and buttons in view, and ignore clicks outside.",
    ],
  }),
  primitive("popover", {
    name: "Popover",
    purpose: "Interactive content anchored to a trigger, such as a date picker or a detail card, opened on click or on hover.",
    use: "Something small that people act on next to its button, such as a date picker, a filter or a detail card.",
    instead: [
      { when: "For the name of an icon button", slug: "tooltip" },
      { when: "For a list of actions", slug: "dropdown-menu" },
      { when: "For a task with several steps", slug: "dialog" },
    ],
    practices: [
      "Use the flush variant for a calendar or a search list, so the popover adds no padding of its own.",
      "If it opens on hover, keep the trigger a button so a click and Enter open it too.",
      "Keep it small enough to take in at once, with no scrolling but a list's own.",
    ],
  }),
  primitive("dropdown-menu", {
    name: "Dropdown menu",
    purpose: "A menu of actions or view options anchored to a button, with checkbox and radio items. On a phone it opens as a sheet from the bottom.",
    use: "A list of actions on one thing, or view options such as which columns show.",
    instead: [
      { when: "To pick a value in a form", slug: "select" },
      { when: "For a list people search", slug: "command" },
      { when: "For one or two actions with room to show them", slug: "button" },
    ],
    practices: [
      "Put destructive items last, after a separator, and confirm them before they run.",
      "Mark the page people are on with aria-current. A choice they can change is a radio item, which shows a check.",
      "Add a second line only when the name does not say enough, or to say why an item is off.",
      "Give every item an icon or none of them, and leave the icon color to the menu.",
      "Align row menus to the end and filter menus to the start, and name an icon-only trigger, such as Monitor actions.",
    ],
  }),
  primitive("tooltip", {
    name: "Tooltip",
    purpose: "A short label that appears on hover or focus, such as the name of an icon button. Once one opens, the next opens at once.",
    use: "The name of an icon button, or the full text of something cut short.",
    instead: [
      { when: "For anything people click or read at length", slug: "popover" },
      { when: "For help with a form field", slug: "field" },
      { when: "For a condition people must know", slug: "alert" },
    ],
    practices: [
      "Keep it to a short label, never essential information or an action. Touch screens do not show it.",
      "Use a tooltip, not the title attribute, except for the full text of a cut-off line or an exact time.",
      "Add one to an icon-only button unless the icon is familiar: close, menu, copy, delete, send, previous or next.",
      "Say why a control is off in text beside it, not in a tooltip.",
    ],
  }),
  primitive("command", {
    name: "Command",
    purpose: "A searchable list with groups, keyboard selection and shortcut hints, used as a picker or as a Cmd+K command palette. Built on cmdk.",
    use: "Search across many things by name, as the Cmd+K palette or as a picker in a popover.",
    instead: [
      { when: "To pick a value in a form", slug: "combobox" },
      { when: "For a short list of actions", slug: "dropdown-menu" },
    ],
    practices: [
      "Let the keyboard drive it: arrow keys move the selection and Enter runs it. Hover only highlights.",
      "Pass names and other text as keywords. When an item has keywords, only they are searched, never its value.",
      "Group results under headings and mark the current choice with a check.",
      "In the palette, give the dialog a title and description for screen readers.",
    ],
  }),
];
