import type { ApiDoc } from "../component-doc";

export default {
  Alert: {
    does: "The box, as wide as its container.",
    props: {
      variant: {
        values: {
          default: "Neutral and without an icon, for a hint or an offer.",
          info: "Blue, for something to know that needs no action.",
          success: "Green, for something that is now in place.",
          warning: "Amber, for a problem while work can go on.",
          danger: "Red, for something that failed or stops people.",
        },
        default: "default",
      },
      role: {
        type: '"alert" | "status"',
        default: '"alert"',
        does: "`alert` interrupts a screen reader when the box appears. `status` waits for a pause.",
      },
    },
  },
  AlertTitle: { does: "What is true, in a few words. It can stand alone." },
  AlertDescription: { does: "What it means and what to do next." },
  AlertAction: { does: "One or two buttons, below the text or to its right when the alert is about 540px wide." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/alert")>;
