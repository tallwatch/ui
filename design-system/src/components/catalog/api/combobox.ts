import type { ApiDoc } from "../component-doc";

export default {
  Combobox: {
    does: "Holds the picked value, the search text and the open state. It renders no element of its own.",
    props: {
      items: {
        type: "Item[] | { items: Item[] }[]",
        does: "Everything people can pick: strings, `{ value, label }` objects, or groups of either.",
      },
      value: { type: "Item | null", does: "The picked item, when you hold it in state. With `multiple` it is an array." },
      defaultValue: { type: "Item | null", does: "The item picked at first, when the combobox holds its own state." },
      onValueChange: {
        type: "(value, details) => void",
        does: "Runs on every change. `details.reason` says what caused it, such as `item-press` or `escape-key`.",
      },
      multiple: { type: "boolean", default: "false", does: "Lets people pick several, with a checkbox on each option." },
      autoHighlight: { type: "boolean", default: "false", does: "Highlights the first match while people type, so Enter picks it." },
      filteredItems: {
        type: "Item[] | { items: Item[] }[]",
        does: "Your own search results. Render the same ones in `ComboboxList`.",
      },
      inputValue: { type: "string", does: "The search text, when you hold it in state." },
      onInputValueChange: { type: "(query: string) => void", does: "Runs as people type, and when the search is emptied after the list closes." },
      itemToStringLabel: { type: "(item) => string", does: "The text of an item, for objects without a `label`." },
      isItemEqualToValue: {
        type: "(item, value) => boolean",
        default: "Object.is",
        does: "Tells whether an item is the picked one. Compare ids when each render makes the objects again, or the check is missing.",
      },
      disabled: { type: "boolean", default: "false", does: "Fades the field and keeps the list closed." },
    },
  },
  ComboboxTrigger: {
    does: "The button that shows the picked item and opens the list. It fills its container.",
    props: {
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring, and tells screen readers the value is wrong." },
    },
  },
  ComboboxValue: {
    does: "The label of the picked item, as plain text. Put it in a `truncate` span, so a long one is cut.",
    props: {
      placeholder: { type: "ReactNode", does: "Shown while nothing is picked." },
      children: { type: "ReactNode | ((value) => ReactNode)", does: "Your own content in place of the label, such as the chips." },
    },
  },
  ComboboxChips: {
    does: "The field of a combobox with `multiple`. It adds the buttons that clear all and open the list.",
  },
  ComboboxChip: {
    does: "One picked item, with a button that removes it. Render the chips in the order of the value, because the button removes by position.",
  },
  ComboboxChipsInput: {
    does: "The search input after the chips.",
    props: {
      placeholder: { type: "string", does: "What to add. It shows only while nothing is picked." },
      "aria-invalid": { type: "boolean", does: "Draws the error border around the whole field." },
    },
  },
  ComboboxContent: {
    does: "The popup, as wide as the field and at least 256px.",
    props: {
      side: { type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', does: "The side it opens on. It flips when there is no room." },
      align: {
        values: { start: "Lines up with the field's left edge.", center: "Centers on the field.", end: "Lines up with the right edge." },
        default: "start",
      },
    },
  },
  ComboboxInput: {
    does: "The search box at the top of the popup, for a combobox with a `ComboboxTrigger`.",
    props: { placeholder: { type: "string", does: "What people can search by." } },
  },
  ComboboxEmpty: { does: "The message when nothing matches. It is hidden until then." },
  ComboboxList: {
    does: "The options that match. It scrolls past 288px.",
    props: {
      children: {
        type: "ReactNode | ((item, index) => ReactNode)",
        does: "A function draws one item or group, and runs only for the ones that match. Options you map yourself are not filtered.",
      },
    },
  },
  ComboboxGroup: {
    does: "Options under one heading.",
    props: { items: { type: "Item[]", does: "The options in this group." } },
  },
  ComboboxLabel: { does: "The heading of a group, and its name for screen readers." },
  ComboboxItem: {
    does: "One option. The picked one has a check.",
    props: {
      value: { type: "Item", does: "The item this option stands for. It has to be one of `items`." },
      disabled: { type: "boolean", default: "false", does: "Fades the option and stops people from picking it." },
    },
  },
  ComboboxSeparator: { does: "A line between two groups." },
  ComboboxTagInput: {
    does: "A field for values people type, shown as chips. It stands alone, without a `Combobox` around it, and takes only these props.",
    props: {
      value: { type: "string[]", required: true, does: "The tags. You always hold them in state." },
      onValueChange: { type: "(tags: string[]) => void", required: true, does: "Runs with the full list after a tag is added or removed." },
      id: { type: "string", does: "Goes on the input, so a label can point at it." },
      "aria-label": { type: "string", does: "Names the input when no visible label points at it." },
      validate: {
        type: "(candidate: string, tags: string[]) => boolean",
        does: "Return `false` to refuse a tag. Duplicates are refused for you.",
      },
      separators: { type: "string[]", default: '[","]', does: "Keys that add the tag, besides Enter. Pasted text is split on them, and on new lines and tabs." },
      placeholder: { type: "string", default: '"Add a tag"', does: "An example value." },
      hint: { type: "string", default: '"Enter adds, Backspace removes"', does: "The line under the field. The reason takes its place for a moment when a tag is refused." },
      disabled: { type: "boolean", default: "false", does: "Fades the field and stops typing and removing." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/combobox")>;
