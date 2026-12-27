import type { ApiDoc } from "../component-doc";

export default {
  TooltipProvider: {
    does: "Shares the timing between tooltips. Without it, each one waits 600ms.",
    props: {
      delay: { type: "number", default: "200", does: "How long the pointer rests on a trigger before the tooltip opens, in milliseconds." },
      closeDelay: { type: "number", default: "120", does: "How long a tooltip stays after the pointer leaves, in milliseconds." },
      timeout: { type: "number", default: "400", does: "How long after one tooltip closes the next opens without a delay, in milliseconds." },
    },
  },
  Tooltip: {
    does: "Holds the open state of one tooltip. It renders no element of its own.",
    props: {
      disabled: { type: "boolean", default: "false", does: "Keeps the tooltip from opening, such as while the label is visible beside the icon." },
      open: { type: "boolean", does: "Forces it open or closed. Without it, hover and focus decide." },
      onOpenChange: { type: "(open: boolean, details) => void", does: "Runs when it asks to open or close." },
    },
  },
  TooltipTrigger: {
    does: "The element the tooltip belongs to.",
    props: {
      render: { type: "ReactElement", does: "The element to use as the trigger, such as a `<Button />`. Without it you get an unstyled button." },
      delay: { type: "number", does: "Overrides the delay of the provider, in milliseconds." },
      closeOnClick: { type: "boolean", default: "true", does: "Hides the tooltip when the trigger is pressed. Turn it off when the press changes the text." },
    },
  },
  TooltipContent: {
    does: "The label. It wraps at 320px, and can hold a `Kbd`.",
    props: {
      side: { type: '"top" | "right" | "bottom" | "left"', default: '"top"', does: "The side it opens on. It flips when there is no room." },
      align: {
        values: {
          start: "Lines up with the trigger's left edge.",
          center: "Centers on the trigger.",
          end: "Lines up with the trigger's right edge.",
        },
        default: "center",
      },
      sideOffset: { type: "number", default: "4", does: "The gap to the trigger, in pixels." },
      alignOffset: { type: "number", default: "0", does: "Moves it along the edge of the trigger, in pixels." },
      anchor: { type: "Element | RefObject", does: "The element it points at, when that is not the trigger." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/tooltip")>;
