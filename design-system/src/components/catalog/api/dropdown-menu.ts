import type { ApiDoc } from "../component-doc";

const SIDE = '"top" | "right" | "bottom" | "left"';

export default {
  DropdownMenu: {
    does: "Holds the open state. It renders no element of its own.",
    props: {
      open: { type: "boolean", does: "Whether the menu is open, when you hold it in state." },
      onOpenChange: { type: "(open: boolean) => void", does: "Runs when the menu opens or closes." },
      modal: { type: "boolean", default: "true", does: "Blocks clicks and scrolling on the page while the menu is open." },
    },
  },
  DropdownMenuTrigger: {
    does: "The button that opens the menu.",
    props: {
      render: { type: "ReactElement", does: "The element to draw as the trigger, such as `<Button />`. Without it you get an unstyled button." },
      disabled: { type: "boolean", default: "false", does: "Keeps the menu closed." },
    },
  },
  DropdownMenuContent: {
    does: "The menu itself: a popup beside the trigger, or a sheet from the bottom of a phone screen.",
    props: {
      size: {
        values: { default: "At least 160px wide.", lg: "At least 240px wide, for rows with an avatar or a long name." },
        default: "default",
        does: "The width follows the longest item, up to 320px.",
      },
      capHeight: { type: "boolean", default: "false", does: "Caps the menu at 256px and scrolls the rest, for a long list." },
      align: {
        values: { start: "Lines up with the trigger's left edge.", center: "Centers on the trigger.", end: "Lines up with the right edge, for a trigger at the end of a row." },
        default: "start",
      },
      side: { type: SIDE, default: '"bottom"', does: "The side it opens on. It flips when there is no room." },
      sideOffset: { type: "number", default: "6", does: "The gap to the trigger, in pixels." },
      alignOffset: { type: "number", default: "0", does: "Slides the menu along the trigger's edge, in pixels." },
    },
  },
  DropdownMenuGroup: {
    does: "Ties items to the label above them, so screen readers announce the label with the group.",
  },
  DropdownMenuLabel: {
    does: "A small heading over a group. It throws an error outside a `DropdownMenuGroup`.",
  },
  DropdownMenuItem: {
    does: "One action, or a link to another page.",
    props: {
      variant: {
        values: { default: "Plain text with a muted icon.", destructive: "Red text, icon and highlight, for deleting or removing." },
        default: "default",
      },
      onClick: { type: "(event: MouseEvent) => void", does: "Runs on a click, Enter or Space. The menu closes by itself." },
      render: { type: "ReactElement", does: "The element to draw as the item, such as a `Link`." },
      disabled: { type: "boolean", default: "false", does: "Fades the item and ignores clicks. The arrow keys still reach it." },
      closeOnClick: { type: "boolean", default: "true", does: "Set it to `false` for an action people repeat, such as zooming in." },
      "aria-current": { type: '"page"', does: "Tints the item and sets it in medium weight, to mark the page people are on." },
    },
  },
  DropdownMenuItemDescription: {
    does: "A second, smaller line inside any item. It stays readable when the item is disabled.",
  },
  DropdownMenuCheckboxItem: {
    does: "A setting people turn on or off.",
    props: {
      checked: { type: "boolean", does: "Whether the box is ticked, when you hold it in state." },
      defaultChecked: { type: "boolean", default: "false", does: "Whether it starts ticked, when the item holds its own state. That state is lost when the menu closes." },
      onCheckedChange: { type: "(checked: boolean) => void", does: "Runs when someone ticks or clears it." },
      disabled: { type: "boolean", default: "false", does: "Fades the item and keeps its value, for something that is always on." },
      closeOnClick: { type: "boolean", default: "false", does: "Closes the menu after a click." },
    },
  },
  DropdownMenuRadioGroup: {
    does: "Holds the picked value for the radio items inside it.",
    props: {
      value: { type: "string", does: "The picked value, when you hold it in state." },
      defaultValue: { type: "string", does: "The value picked at first, when the group holds its own state. That state is lost when the menu closes." },
      onValueChange: { type: "(value: string) => void", does: "Runs when someone picks another item." },
    },
  },
  DropdownMenuRadioItem: {
    does: "One choice in a group. The picked one has a check.",
    props: {
      value: { type: "string", required: true, does: "What `onValueChange` receives." },
      disabled: { type: "boolean", default: "false", does: "Shows the choice but does not let anyone pick it." },
      closeOnClick: { type: "boolean", default: "false", does: "Closes the menu after a pick." },
    },
  },
  DropdownMenuSeparator: {
    does: "A line between groups, from edge to edge.",
  },
  DropdownMenuSub: {
    does: "Holds the open state of a submenu. It goes where an item would.",
  },
  DropdownMenuSubTrigger: {
    does: "The item that opens the submenu. It adds its own arrow.",
    props: {
      disabled: { type: "boolean", default: "false", does: "Fades the item and keeps the submenu closed." },
      openOnHover: { type: "boolean", default: "true", does: "Set it to `false` to open the submenu only on a click or a key." },
    },
  },
  DropdownMenuSubContent: {
    does: "The submenu. It takes every prop of `DropdownMenuContent`, with other defaults for its place.",
    props: {
      side: { type: SIDE, default: '"right"', does: "The side it opens on. It flips when there is no room." },
      sideOffset: { type: "number", default: "4", does: "The gap to the item, in pixels." },
      alignOffset: { type: "number", default: "-4", does: "Slides the submenu along the item that opened it, in pixels, so its first row sits beside that item." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/dropdown-menu")>;
