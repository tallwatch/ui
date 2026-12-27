import type { ApiDoc } from "../component-doc";

export default {
  AlertDialog: {
    does: "Holds the open state. It renders no element of its own.",
    props: {
      open: { type: "boolean", does: "Whether it is open, when you hold that in state." },
      defaultOpen: { type: "boolean", default: "false", does: "Starts open, when the dialog holds its own state." },
      onOpenChange: {
        type: "(open: boolean, details) => void",
        does: "Runs when the trigger, Cancel or Esc asks for a change. Leave `open` as it was to refuse, or call `details.cancel()` when the dialog holds its own state.",
      },
      onOpenChangeComplete: { type: "(open: boolean) => void", does: "Runs after the animation ends. Clear an error here, so it does not vanish in view." },
    },
  },
  AlertDialogTrigger: {
    does: "The button that opens the dialog.",
    props: {
      render: { type: "ReactElement", does: "The element to use as the trigger, such as `<Button />`. Without it you get an unstyled button." },
    },
  },
  AlertDialogContent: {
    does: "The panel in the middle of the screen, at most 512px wide and 320px on a phone.",
    props: {
      initialFocus: { type: "boolean | RefObject | (openType) => element", does: "The control that gets focus on open, when it is not the first one." },
      finalFocus: { type: "boolean | RefObject | (closeType) => element", does: "Where focus goes on close, when the element that opened the dialog is gone." },
    },
  },
  AlertDialogHeader: { does: "Stacks the title and the description." },
  AlertDialogTitle: { does: "The question, and the name screen readers announce." },
  AlertDialogDescription: { does: "What happens if people go ahead, read out after the title." },
  AlertDialogFooter: { does: "The row of buttons, aligned right. On a phone they stack with the action on top." },
  AlertDialogCancel: {
    does: "Closes the dialog without running the action.",
    props: {
      variant: {
        does: "Any `variant` of Button. Keep `outline`, so the action beside it stands out.",
        values: {
          outline: "Bordered.",
          default: "Solid, in the primary color.",
          secondary: "Filled in a quiet gray.",
          ghost: "No fill until hovered.",
          dashed: "A dashed border.",
          destructive: "Tinted red.",
          link: "Underlined text.",
          crumb: "Muted text.",
        },
        default: "outline",
      },
      disabled: { type: "boolean", default: "false", does: "Ignores presses while the action runs. Esc still asks to close." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/alert-dialog")>;
