import type { ApiDoc } from "../component-doc";

export default {
  Popover: {
    does: "Holds the open state. It renders no element of its own.",
    props: {
      open: { type: "boolean", does: "Whether it is open, when you hold that in state." },
      defaultOpen: { type: "boolean", default: "false", does: "Starts open, when the popover holds its own state." },
      onOpenChange: { type: "(open: boolean, details) => void", does: "Runs when something asks it to open or close. `details.reason` says what." },
      onOpenChangeComplete: { type: "(open: boolean) => void", does: "Runs after the animation ends. Reset the content here." },
    },
  },
  PopoverTrigger: {
    does: "The button that opens the popover.",
    props: {
      render: { type: "ReactElement", does: "The element to use as the trigger, such as `<Button />`. Without it you get an unstyled button." },
      openOnHover: { type: "boolean", default: "false", does: "Also opens it when the pointer rests on the trigger." },
      delay: { type: "number", default: "300", does: "How long the pointer rests before it opens, in milliseconds. Only with `openOnHover`." },
      closeDelay: { type: "number", default: "0", does: "How long it stays after the pointer leaves, in milliseconds. Only with `openOnHover`." },
    },
  },
  PopoverContent: {
    does: "The popup next to the trigger.",
    props: {
      size: {
        values: {
          default: "288px wide, for a few lines or one field.",
          lg: "384px wide, for a list with descriptions.",
          fit: "As wide as its content, for a calendar.",
        },
        default: "default",
      },
      variant: {
        values: {
          default: "16px of padding, and the same gap between the parts.",
          flush: "No padding and no gaps, for a calendar or a list.",
        },
        default: "default",
      },
      side: { type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', does: "The side it opens on. It flips when there is no room." },
      align: {
        values: {
          start: "Lines up with the trigger's left edge.",
          center: "Centers on the trigger.",
          end: "Lines up with the right edge, for a trigger at the end of a row.",
        },
        default: "center",
      },
      sideOffset: { type: "number", default: "4", does: "The gap to the trigger, in pixels." },
      alignOffset: { type: "number", default: "0", does: "Moves it along the trigger's edge, in pixels." },
      initialFocus: { type: "boolean | RefObject | (openType) => element", does: "The control that gets focus on open, instead of the first. `false` leaves focus on the trigger." },
      finalFocus: { type: "boolean | RefObject | (closeType) => element", does: "Where focus goes on close, instead of the trigger." },
    },
  },
  PopoverHeader: { does: "Stacks the title and the description. A `flush` popover pads it by 12px." },
  PopoverTitle: { does: "The heading, and the name screen readers announce when the popover opens." },
  PopoverDescription: { does: "A sentence under the title, read out after it." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/popover")>;
