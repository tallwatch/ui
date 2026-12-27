import type { ApiDoc } from "../component-doc";

export default {
  InputGroup: {
    does: "One 36px tall border around the input and its addons.",
  },
  InputGroupInput: {
    does: "The input, without a border of its own.",
    props: {
      type: { type: "string", default: '"text"', does: "The kind of value, such as `number`, `url` or `password`." },
      value: { type: "string", does: "The text, when you hold it in state." },
      onChange: { type: "(event: ChangeEvent<HTMLInputElement>) => void", does: "Runs on every change. The text is `event.target.value`." },
      placeholder: { type: "string", does: "An example value, shown while the input is empty." },
      disabled: { type: "boolean", default: "false", does: "Fades the whole group. Disable a button in an addon yourself." },
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring around the whole group." },
    },
  },
  InputGroupAddon: {
    does: "Holds an icon, a `Kbd`, text or a button. A click on it focuses the input.",
    props: {
      align: {
        values: {
          "inline-start": "Before the text, for an icon or a prefix.",
          "inline-end": "After the text, for a unit or a button.",
        },
        default: "inline-start",
      },
    },
  },
  InputGroupText: {
    does: "Fixed text in an addon, such as a unit or a domain.",
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/input-group")>;
