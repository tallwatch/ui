import type { ApiDoc } from "../component-doc";

export default {
  Label: {
    does: "The visible name of one control. It renders a `<label>` element.",
    props: {
      htmlFor: {
        type: "string",
        does: "The `id` of the control, which gets its name from the label. A click on the label acts on it.",
      },
      children: {
        type: "ReactNode",
        does: "The name. Long text wraps.",
      },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/label")>;
