import type { ApiDoc } from "../component-doc";

export default {
  ButtonGroup: {
    does: "Joins the buttons inside it into one shape.",
    props: {
      variant: {
        values: {
          default: "Leaves the look to the buttons.",
          quiet: "Fills the whole group when someone points at it or opens its menu.",
        },
        default: "default",
      },
      width: {
        values: {
          auto: "As wide as its buttons.",
          responsive: "Spans its container below 768px. The buttons keep their own width.",
        },
        default: "auto",
      },
      "aria-label": { type: "string", does: "The name of the group for screen readers." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/button-group")>;
