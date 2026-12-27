import type { ApiDoc } from "../component-doc";

export default {
  Separator: {
    does: "A 1px line with no margin. The gap of the layout around it sets the space.",
    props: {
      orientation: {
        values: {
          horizontal: "As wide as its container.",
          vertical: "As tall as its flex or grid row.",
        },
        default: "horizontal",
      },
      "aria-hidden": { type: "boolean", does: "Hides the line from screen readers." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/separator")>;
