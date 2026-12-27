import type { ApiDoc } from "../component-doc";

export default {
  Sheet: {
    does: "Holds the open state. It renders no element of its own.",
    props: {
      open: { type: "boolean", does: "Whether it is open, when you hold that in state." },
      defaultOpen: { type: "boolean", default: "false", does: "Whether it starts open, when it holds its own state." },
      onOpenChange: {
        type: "(open: boolean, details) => void",
        does: "Runs when a person asks to open or close it. Leave `open` as it was to refuse, or call `details.cancel()` without `open`.",
      },
      onOpenChangeComplete: { type: "(open: boolean) => void", does: "Runs after the animation. Reset a form here." },
      disablePointerDismissal: { type: "boolean", default: "false", does: "Ignores clicks outside. Esc still closes it." },
    },
  },
  SheetTrigger: {
    does: "The button that opens the sheet. Leave it out when something else sets `open`.",
    props: {
      render: { type: "ReactElement", does: "The element to use, such as `<Button />`. The default has no styles." },
    },
  },
  SheetContent: {
    does: "The panel at the edge of the screen. It adds no padding to your content and does not scroll.",
    props: {
      variant: {
        values: {
          default: "Three quarters of the screen wide, up to 384px.",
          detail: "The full screen on a phone, and up to 512px above that.",
          wide: "The full screen on a phone, and up to 896px above that. It leaves no gap between its parts.",
        },
        default: "default",
      },
      side: {
        values: { right: "Slides in from the right.", left: "Slides in from the left." },
        default: "right",
      },
      showCloseButton: { type: "boolean", default: "true", does: "Shows the X in the top right corner." },
      initialFocus: { type: "boolean | RefObject | (openType) => element", does: "The control that gets focus on open, when it is not the first one." },
      finalFocus: { type: "boolean | RefObject | (closeType) => element", does: "Where focus goes on close, when the element that opened the sheet is gone." },
    },
  },
  SheetHeader: {
    does: "Holds the title and the description, with 16px of padding.",
    props: {
      layout: {
        values: { stack: "The description goes under the title.", row: "Everything on one line, pushed to the two ends." },
        default: "stack",
      },
      divided: { type: "boolean", default: "false", does: "Draws a line under the header, for content that scrolls." },
    },
  },
  SheetTitle: { does: "The heading, and the name screen readers announce." },
  SheetDescription: { does: "A sentence under the title, read out after it." },
  SheetClose: {
    does: "A button of your own that closes the sheet, such as Cancel.",
    props: {
      render: { type: "ReactElement", does: "The element to use, such as `<Button />`. The default has no styles." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/sheet")>;
