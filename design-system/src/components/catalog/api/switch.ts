import type { ApiDoc } from "../component-doc";

export default {
  Switch: {
    does: "The track and its thumb, 28 by 16 pixels. The area that takes clicks is larger.",
    props: {
      checked: { type: "boolean", does: "Whether it is on, when you hold that in state." },
      defaultChecked: { type: "boolean", default: "false", does: "Whether it starts on, when it holds its own state." },
      onCheckedChange: { type: "(checked: boolean) => void", does: "Runs with the new state when someone flips it." },
      disabled: { type: "boolean", default: "false", does: "Fades the switch and ignores clicks and keys." },
      readOnly: { type: "boolean", default: "false", does: "Refuses changes but stays focusable. It looks like any other switch, so prefer `disabled`." },
      id: { type: "string", does: "What the `htmlFor` of the label points at." },
      "aria-describedby": { type: "string", does: "The `id` of the text that explains the setting." },
      "aria-label": { type: "string", does: "The name, when no visible label fits." },
      name: { type: "string", does: "The key in a submitted form. It sends `on` when the switch is on, and nothing when it is off." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/switch")>;
