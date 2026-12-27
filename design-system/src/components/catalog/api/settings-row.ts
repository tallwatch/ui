import type { ApiDoc } from "../component-doc";

export default {
  SettingsGroup: {
    does: "Stacks the rows and draws a line between them.",
    props: {
      inset: {
        type: "boolean",
        default: "false",
        does: "Adds 16px around the text and controls, and keeps the lines at full width.",
      },
    },
  },
  SettingsRow: {
    does: "One setting, with the text on the left and the control on the right. They stack below 640px.",
    props: {
      label: { type: "ReactNode", required: true, does: "The name of the setting." },
      description: { type: "ReactNode", does: "What the setting changes, or its value in a row without a control." },
      htmlFor: { type: "string", does: "The `id` of the control the label and the description belong to." },
      disabledReason: { type: "ReactNode", does: "Why the setting is off, shown after the description." },
      media: { type: "ReactNode", does: "An avatar or icon before the text." },
      children: { type: "ReactNode", does: "The control." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/settings-row")>;
