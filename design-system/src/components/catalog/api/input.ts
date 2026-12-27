import type { ApiDoc } from "../component-doc";

export default {
  Input: {
    does: "An `input` element that fills its container.",
    props: {
      size: {
        values: { default: "36px tall, the height of a button.", lg: "40px tall, for a page with one short form." },
        default: "default",
      },
      type: { type: "string", default: '"text"', does: "The kind of value, such as `email`, `number` or `file`." },
      value: { type: "string", does: "The text, when you hold it in state." },
      defaultValue: { type: "string", does: "The text at first, when the input holds its own state." },
      onChange: { type: "(event: ChangeEvent<HTMLInputElement>) => void", does: "Runs on every change. The text is `event.target.value`." },
      placeholder: { type: "string", does: "An example value, shown while the input is empty." },
      maxLength: { type: "number", does: "Stops typing and cuts a paste at this many characters." },
      readOnly: { type: "boolean", default: "false", does: "Refuses typing, and keeps the focus and the value in the form." },
      disabled: { type: "boolean", default: "false", does: "Fades the input, and leaves its value out of the form." },
      autoComplete: { type: "string", does: "What the browser may fill in, such as `email` or `new-password`." },
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/input")>;
