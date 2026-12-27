import type { ApiDoc } from "../component-doc";

export default {
  ActionButton: {
    does: "A Button that shows how its request is going.",
    props: {
      state: {
        required: true,
        values: {
          idle: "Shows `children`.",
          pending: "Shows a spinner and `pendingLabel`, and ignores presses.",
          success: "Shows a check and `successLabel` for 1.4 seconds, then `children`.",
          error: "Shows an alert icon and `errorLabel` for 1.4 seconds, then `children`.",
        },
      },
      children: { type: "ReactNode", does: "The label at rest, such as Send test alert." },
      pendingLabel: { type: "ReactNode", required: true, does: "What is happening, such as Sending." },
      successLabel: { type: "ReactNode", required: true, does: "What was done, such as Alert sent." },
      errorLabel: { type: "ReactNode", required: true, does: "What did not happen, such as Not sent." },
      onClick: { type: "(event) => void", does: "Starts the request. It does not run while the state is pending." },
      variant: {
        does: "The look, as on Button. The label takes the color of the state, except on `default` and `destructive`.",
        values: {
          default: "Solid, in the primary color.",
          outline: "Bordered.",
          secondary: "Filled in a quiet gray.",
          ghost: "No fill until hovered.",
          dashed: "A dashed border.",
          destructive: "Tinted red.",
          link: "Underlined text.",
          crumb: "Muted text.",
        },
        default: "default",
      },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/action-button")>;
