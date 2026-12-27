import type { ApiDoc } from "../component-doc";

export default {
  CopyButton: {
    does: "A Button that copies a value when pressed. It takes every Button prop except `onClick`.",
    props: {
      value: { type: "string", required: true, does: "The text that lands on the clipboard." },
      layout: {
        values: {
          action: "A copy icon, then `children` when there are any.",
          value: "The value itself, then the icon. It ignores `children`.",
        },
        default: "action",
      },
      children: { type: "ReactNode", does: "The label in the action layout. Without it the button is icon-only." },
      variant: {
        values: {
          default: "Solid.",
          outline: "Bordered. What the action layout uses.",
          secondary: "Filled in a quiet gray. What the value layout uses.",
          ghost: "No fill until someone points at it, for an icon beside a value.",
          dashed: "A dashed border.",
          destructive: "Tinted red.",
          link: "Underlined text.",
          crumb: "Muted text.",
        },
      },
      size: {
        type: "Button size",
        does: "Any Button size. Left out, it is `sm`, or `icon-sm` when there is no label.",
      },
      disabled: { type: "boolean", default: "false", does: "Fades it to half and takes it out of the Tab order." },
      "aria-label": { type: "string", does: "The accessible name. The value layout defaults to Copy and the value." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/copy-button")>;
