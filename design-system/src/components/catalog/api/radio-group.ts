import type { ApiDoc } from "../component-doc";

export default {
  RadioGroup: {
    does: "Holds the picked value and lays out the options.",
    props: {
      layout: {
        values: {
          stack: "One option per row, 10px apart.",
          columns: "Two equal columns, on phones too.",
        },
        default: "stack",
      },
      value: { type: "string", does: "The picked option, when you hold it in state." },
      defaultValue: { type: "string", does: "The option picked at first, when the group holds its own state." },
      onValueChange: { type: "(value: string) => void", does: "Runs when someone picks another option." },
      disabled: { type: "boolean", default: "false", does: "Fades every option and refuses a change." },
      readOnly: { type: "boolean", default: "false", does: "Refuses a change without fading the options." },
      required: { type: "boolean", default: "false", does: "Announces the group as required. With a `name`, it also blocks the form until an option is picked." },
      name: { type: "string", does: "The key of the picked `value` in the submitted form." },
      "aria-label": { type: "string", does: "The name of the group, when no legend on the page says it." },
      "aria-labelledby": { type: "string", does: "The `id` of the legend or heading that names the group." },
    },
  },
  RadioGroupItem: {
    does: "The circle of one option, with a dot when picked.",
    props: {
      value: { type: "string", required: true, does: "The value of the group when this option is picked." },
      disabled: { type: "boolean", default: "false", does: "Fades this option, and the arrow keys skip it." },
      id: { type: "string", does: "The target of the label's `htmlFor`. A label around the option does not need it." },
      "aria-label": { type: "string", does: "The name of the option, when it has no visible label." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/radio-group")>;
