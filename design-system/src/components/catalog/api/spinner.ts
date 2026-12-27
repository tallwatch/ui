import type { ApiDoc } from "../component-doc";

export default {
  Spinner: {
    does: "A turning icon in the color of the text around it.",
    props: {
      size: {
        values: {
          default: "16px, for a line of text or a field.",
          sm: "12px, for small text or a table row.",
          lg: "24px, for a spinner on its own.",
        },
        default: "default",
      },
      label: { type: "string", does: "What is loading, for screen readers. Without it they skip the spinner." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/spinner")>;
