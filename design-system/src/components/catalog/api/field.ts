import type { ApiDoc } from "../component-doc";

export default {
  FieldSet: {
    does: "Groups related fields in a `fieldset`.",
    props: {
      layout: {
        values: {
          stack: "The legend sits above the fields.",
          aside: "From 1024px up, the legend sits beside the fields.",
        },
        default: "stack",
      },
      disabled: { type: "boolean", default: "false", does: "Turns off the inputs, selects and buttons inside. Give a checkbox, a radio button and a switch their own `disabled`." },
    },
  },
  FieldLegend: {
    does: "The name of the group. Put it first in the `FieldSet`.",
    props: {
      variant: {
        values: {
          legend: "16px, for several fields.",
          label: "14px, for options that answer one question.",
        },
        default: "legend",
      },
    },
  },
  FieldGroup: {
    does: "Stacks fields 28px apart. A responsive field needs one around it.",
  },
  Field: {
    does: "One control with its label, description and error.",
    props: {
      orientation: {
        values: {
          vertical: "The label is above the control.",
          horizontal: "The label and the control share a line, for a checkbox or radio button.",
          responsive: "Vertical until the `FieldGroup` is 448px wide, then horizontal.",
        },
        default: "vertical",
      },
      "data-invalid": {
        type: "boolean",
        does: "Turns the label red.",
      },
    },
  },
  FieldContent: {
    does: "Keeps a label and its description in one column beside the control.",
  },
  FieldLabel: {
    does: "The name of the control. Around a whole `Field`, it makes a card.",
    props: {
      htmlFor: { type: "string", does: "The `id` of the control. A card does not need it." },
      weight: {
        values: {
          medium: "For the label of a field.",
          normal: "For an option under a legend.",
        },
        default: "medium",
      },
    },
  },
  FieldTitle: {
    does: "The title in a card. It looks like a label and renders a `div`.",
  },
  FieldDescription: {
    does: "What the value is for, in muted text.",
  },
  FieldError: {
    does: "How to fix the value, in red. Render it only while there is an error.",
  },
  FieldSeparator: {
    does: "A line between two parts of a form.",
    props: { children: { type: "ReactNode", does: "A word in the middle of the line, such as `or`." } },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/field")>;
