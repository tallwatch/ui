import type { ApiDoc } from "../component-doc";

export default {
  Skeleton: {
    does: "A pulsing block that fills its parent.",
    props: {
      shape: {
        values: {
          rounded: "Small corners, for text, icons and controls.",
          card: "The corners of a panel, for a whole panel.",
          flat: "Square corners, for a bar or a block that touches the edges.",
        },
        default: "rounded",
      },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/skeleton")>;
