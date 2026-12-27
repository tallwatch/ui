import type { ApiDoc } from "../component-doc";

export default {
  Dialog: {
    does: "Holds the open state. It renders no element of its own.",
    props: {
      open: { type: "boolean", does: "Whether it is open, when you hold that in state. You need this to close it from your own code, such as after a save." },
      defaultOpen: { type: "boolean", default: "false", does: "Starts open, when the dialog holds its own state." },
      onOpenChange: {
        type: "(open: boolean, details) => void",
        does: "Runs when the trigger, a close button, Esc or a click outside asks for a change. Leave `open` as it was to refuse. If the dialog holds its own state, call `details.cancel()`.",
      },
      onOpenChangeComplete: { type: "(open: boolean) => void", does: "Runs after the animation ends. Clear a form here, so it does not empty while people still see it." },
      disablePointerDismissal: { type: "boolean", default: "false", does: "Ignores clicks outside, so a stray click cannot throw away what someone typed. Esc still closes it." },
    },
  },
  DialogTrigger: {
    does: "The button that opens the dialog. Leave it out when something else sets `open`.",
    props: {
      render: { type: "ReactElement", does: "The element to use as the trigger, such as `<Button />`. Without it you get an unstyled button." },
    },
  },
  DialogContent: {
    does: "The panel in the middle of the screen, with the dimmed page behind it. It never grows taller than the screen.",
    props: {
      size: {
        does: "The widest it gets. On a phone every size fills the screen but for a 16px margin.",
        values: {
          md: "448px, for a question or a few fields.",
          lg: "512px, for a form with longer labels or help text.",
          xl: "576px, for a log or a list.",
          "2xl": "672px, for two columns.",
          "5xl": "1024px, for a screenshot or a preview.",
        },
        default: "md",
      },
      variant: {
        values: {
          default: "Pads everything by 24px. When the content is too tall, the whole dialog scrolls.",
          flush: "Adds no padding around the body and draws a line under the header and above the footer, which stay put while your body scrolls.",
        },
        default: "default",
      },
      showCloseButton: { type: "boolean", default: "true", does: "Shows the X in the top right corner. Turn it off only when another button closes the dialog, because touch screen readers have no Esc key." },
      initialFocus: { type: "boolean | RefObject | (openType) => element", does: "The control that gets focus on open, when the first one is not the right place to start. `false` leaves focus where it was." },
      finalFocus: { type: "boolean | RefObject | (closeType) => element", does: "Where focus goes on close, when the trigger is gone by then." },
    },
  },
  DialogHeader: { does: "Stacks the title and the description." },
  DialogTitle: { does: "The heading, and the name screen readers announce when the dialog opens. A long title wraps." },
  DialogDescription: { does: "A sentence under the title, read out after it." },
  DialogFooter: {
    does: "The row of buttons, aligned right. On a phone they stack with the last one on top.",
    props: {
      showCloseButton: { type: "boolean", default: "false", does: "Adds an outlined Close button after your own, for a dialog that is only there to be read." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/dialog")>;
