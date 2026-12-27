import type { ApiDoc } from "../component-doc";

export default {
  Command: {
    does: "Holds the search text and the highlighted item, and handles the keys.",
    props: {
      label: { type: "string", does: "The name of the search field for screen readers." },
      shouldFilter: { type: "boolean", default: "true", does: "Set it to `false` when your server does the search. Every item you render then shows, in your order." },
      filter: {
        type: "(value: string, search: string, keywords?: string[]) => number",
        does: "Scores an item from 0 to 1, where 0 hides it and the best score comes first. The default is a loose match on the keywords, or on the value when there are none.",
      },
      value: { type: "string", does: "The highlighted item, when you hold it in state." },
      onValueChange: { type: "(value: string) => void", does: "Runs when the highlight moves. Use `onSelect` on an item for a pick." },
      loop: { type: "boolean", default: "false", does: "Lets the arrow keys go from the last item to the first and back." },
    },
  },
  CommandDialog: {
    does: "A dialog near the top of the screen that holds a `Command`, for a palette.",
    props: {
      open: { type: "boolean", does: "Whether the palette is open. Hold it in state, so a button and a shortcut can both open it." },
      onOpenChange: { type: "(open: boolean) => void", does: "Runs when Esc or a click outside asks to close it." },
      title: { type: "string", default: '"Command palette"', does: "The name of the dialog for screen readers. It is never shown." },
      description: { type: "string", default: '"Search for a command to run"', does: "What the palette is for, for screen readers. It is never shown." },
    },
  },
  CommandInput: {
    does: "The search field.",
    props: {
      placeholder: { type: "string", does: "What people can search, such as a name or an address." },
      value: { type: "string", does: "The search text, when you hold it in state." },
      onValueChange: { type: "(search: string) => void", does: "Runs on every key, so wait for a pause before you send a request." },
      onClose: { type: "() => void", does: "Adds a close button on phones, and runs when someone presses it." },
    },
  },
  CommandList: {
    does: "The results. It scrolls past 288px, and keeps one height in a `CommandDialog`.",
    props: {
      label: { type: "string", default: '"Suggestions"', does: "The name of the list for screen readers." },
    },
  },
  CommandEmpty: { does: "Shown when no item matches, or while there are no items yet." },
  CommandGroup: {
    does: "Items under one heading. It hides when none of its items match.",
    props: {
      heading: { type: "ReactNode", does: "The text above the items, and the name of the group for screen readers." },
    },
  },
  CommandItem: {
    does: "One result to pick.",
    props: {
      value: { type: "string", does: "What the item stands for. It defaults to the item's text, so set it when two items can read the same." },
      keywords: { type: "string[]", does: "What the search matches in place of the value." },
      onSelect: { type: "(value: string) => void", does: "Runs on a click or on Enter." },
      disabled: { type: "boolean", default: "false", does: "Fades the item, and the arrow keys skip it." },
      "data-checked": { type: "boolean", does: "Puts a check at the end of the item, for the current choice." },
      forceMount: { type: "boolean", default: "false", does: "Keeps the item in the list whatever people type, for a row such as Try again." },
    },
  },
  CommandShortcut: { does: "Muted text at the end of an item, for its shortcut." },
  CommandFooter: { does: "A row of key hints under the list. It hides on narrow screens." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/command")>;
