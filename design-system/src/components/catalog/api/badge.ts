import type { ApiDoc } from "../component-doc";

export default {
  Badge: {
    does: "The label, 20px tall and as wide as its text. Text that does not fit ends in an ellipsis.",
    props: {
      variant: {
        values: {
          default: "Solid, in the primary color, for the one label that must stand out.",
          secondary: "Gray fill, for counts and plans.",
          outline: "A thin border, for tags.",
          success: "Green with a check, for something that worked.",
          warning: "Amber with an exclamation mark, for something to look at soon.",
          danger: "Red with a cross, for something that failed.",
          info: "Blue with an i, for something to know.",
          up: "Green with a check, for a monitor that passes its checks.",
          degraded: "Amber with an exclamation mark, for a monitor that is slow or partly failing.",
          down: "Red with a cross, for a monitor that fails its checks.",
          paused: "Gray with a minus sign, for a monitor someone switched off.",
          unknown: "Gray with a clock, for a monitor with no result yet. Its label is Pending.",
          maintenance: "Blue, for planned work.",
        },
        default: "default",
      },
      weight: {
        values: {
          medium: "Stands out from the text around it.",
          normal: "The weight of body text, for a longer label such as an error code.",
        },
        default: "medium",
      },
      icon: { type: "IconRef | null", does: "An icon before the text, in place of the one the variant draws. `null` shows none." },
      loading: { type: "boolean", default: "false", does: "Shows a spinner in place of the icon." },
      render: { type: "ReactElement", does: "The element to render instead of a `span`, such as a link." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/badge")>;
