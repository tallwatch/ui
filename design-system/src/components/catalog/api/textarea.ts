import type { ApiDoc } from "../component-doc";

export default {
  Textarea: {
    does: "A `textarea` element that fills the width of its container and grows with its text.",
    props: {
      size: {
        does: "The smallest height.",
        values: {
          default: "64px, about two lines.",
          md: "96px, about four lines.",
          lg: "128px, about five lines.",
          xl: "256px, about twelve lines.",
        },
        default: "default",
      },
      mono: { type: "boolean", default: "false", does: "Sets the text in the monospace font." },
      value: { type: "string", does: "The text, when you hold it in state." },
      defaultValue: { type: "string", does: "The text at first, when the box holds its own state." },
      onChange: { type: "(event: ChangeEvent<HTMLTextAreaElement>) => void", does: "Runs when the text changes." },
      placeholder: { type: "string", does: "Shown while the box is empty." },
      maxLength: { type: "number", does: "Stops typing and cuts a paste at this many characters." },
      readOnly: { type: "boolean", default: "false", does: "Refuses typing, and keeps the focus and the full color." },
      disabled: { type: "boolean", default: "false", does: "Fades the box and leaves the text out of the submitted form." },
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring. Set `data-invalid` on the `Field` too, so the label turns red." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/textarea")>;
