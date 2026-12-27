import type { ApiDoc } from "../component-doc";

export default {
  SegmentedControl: {
    does: "The whole control. It draws the segments from `options`.",
    props: {
      options: {
        type: "{ value: string; label: ReactNode; count?: number; disabledReason?: string }[]",
        required: true,
        does: "The segments, in order. `count` is a number after the label. `disabledReason` turns the segment off and says why in a tooltip.",
      },
      value: {
        type: "string",
        required: true,
        does: "The picked option. Nothing is highlighted when it matches none of `options`.",
      },
      onValueChange: { type: "(value: string) => void", required: true, does: "Runs when someone picks another option." },
      size: {
        values: { default: "36px tall, the height of an input.", sm: "30px tall, for toolbars and page headers." },
        default: "default",
      },
      fit: {
        type: "boolean",
        default: "false",
        does: "Makes each segment as wide as its own label.",
      },
      disabled: { type: "boolean", default: "false", does: "Turns every segment off." },
      "aria-label": { type: "string", does: "Names the control for screen readers." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/toggle-group")>;
