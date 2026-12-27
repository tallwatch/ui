import type { ApiDoc } from "../component-doc";

export default {
  Checkbox: {
    does: "A box with a tick. The area that takes clicks is larger than the box.",
    props: {
      checked: { type: "boolean", does: "Whether it is ticked, when you hold it in state." },
      defaultChecked: { type: "boolean", default: "false", does: "Whether it starts ticked, when it holds its own state." },
      onCheckedChange: { type: "(checked: boolean) => void", does: "Runs when someone ticks or clears it." },
      indeterminate: { type: "boolean", default: "false", does: "Shows a dash in place of the tick." },
      disabled: { type: "boolean", default: "false", does: "Fades it, and takes it out of the Tab order and the submitted form." },
      readOnly: { type: "boolean", default: "false", does: "Refuses changes but keeps focus. It looks like any other checkbox, so say why nothing happens." },
      required: { type: "boolean", default: "false", does: "Blocks the form in the browser until it is ticked." },
      name: { type: "string", does: "The key in the submitted form. A cleared checkbox sends nothing." },
      value: { type: "string", default: '"on"', does: "What it sends under `name` when it is ticked." },
      id: { type: "string", does: "What `htmlFor` on the label points at. A label around the checkbox needs none." },
      "aria-invalid": { type: "boolean", does: "Draws the error border and ring, and tells screen readers about it." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/checkbox")>;
