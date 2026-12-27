import type { ApiDoc } from "../component-doc";

export default {
  Select: {
    does: "Holds the value and the open state. It renders no element of its own.",
    props: {
      items: {
        type: "{ value: string; label: ReactNode }[]",
        does: "The options as data. The trigger looks up the label here, so without it people see the raw value.",
      },
      value: { type: "string | null", does: "The picked value, when you hold it in state. `null` means nothing is picked." },
      defaultValue: { type: "string | null", does: "The value picked at first, when the select holds its own state." },
      onValueChange: { type: "(value: string | null) => void", does: "Runs when someone picks an option." },
      disabled: { type: "boolean", default: "false", does: "Fades the trigger and keeps the list closed." },
    },
  },
  SelectTrigger: {
    does: "The button that shows the picked option and opens the list.",
    props: {
      variant: {
        values: { outline: "Bordered, for forms.", secondary: "Filled, for toolbars and panel headers." },
        default: "outline",
      },
      size: {
        values: { default: "36px tall, the height of an input.", sm: "32px tall, for toolbars and panel headers." },
        default: "default",
      },
      width: {
        values: { auto: "As wide as the picked label.", full: "Fills its container, as a form field should." },
        default: "auto",
      },
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring, and tells screen readers the value is wrong." },
    },
  },
  SelectValue: {
    does: "The label of the picked option, cut to one line.",
    props: {
      placeholder: { type: "ReactNode", does: "Shown while nothing is picked." },
    },
  },
  SelectContent: {
    does: "The list, in a popup at least as wide as the trigger.",
    props: {
      side: { type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', does: "The side it opens on. It flips when there is no room." },
      align: {
        values: { start: "Lines up with the trigger's left edge.", center: "Centers on the trigger.", end: "Lines up with the right edge, for a trigger at the end of a row." },
        default: "start",
      },
      sideOffset: { type: "number", default: "6", does: "The gap to the trigger, in pixels." },
    },
  },
  SelectItem: {
    does: "One option. The picked one has a check.",
    props: {
      value: { type: "string", does: "What `onValueChange` receives. It has to match a value in `items`." },
      disabled: { type: "boolean", default: "false", does: "Shows the option but does not let anyone pick it." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/select")>;
