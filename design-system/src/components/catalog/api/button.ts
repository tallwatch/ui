import type { ApiDoc } from "../component-doc";

export default {
  Button: {
    does: "The button itself.",
    props: {
      variant: {
        values: {
          default: "Solid, in the primary color. The one main action on a view.",
          outline: "Bordered. An action beside the main one, or on its own in a page.",
          secondary: "Filled in a quiet gray, for panel headers.",
          ghost: "No fill until someone points at it, for toolbars and icon buttons inside other controls.",
          dashed: "A dashed border, for adding something optional, such as a filter.",
          destructive: "Tinted red, for deleting or removing.",
          link: "Underlined text with no fill, for a minor action.",
          crumb: "Muted text that gets stronger on hover, for a step in a breadcrumb.",
        },
        default: "default",
      },
      size: {
        values: {
          default: "36px tall, the height of an input.",
          xs: "24px tall with smaller text, for tight spots such as a code block.",
          sm: "32px tall, for toolbars and table rows.",
          lg: "40px tall, for a page with one main action, such as signing in.",
          icon: "A 36px square.",
          "icon-xs": "A 24px square with a 12px icon.",
          "icon-sm": "A 32px square.",
          "icon-lg": "A 40px square.",
        },
        default: "default",
      },
      width: {
        values: {
          auto: "As wide as its label.",
          full: "Fills its container.",
          responsive: "Fills its container on a phone, and fits its label from 768px up.",
        },
        default: "auto",
      },
      shape: {
        values: { default: "Slightly rounded corners.", pill: "Fully round ends, for a suggestion people can tap." },
        default: "default",
      },
      type: {
        does: "What it does in a form.",
        values: {
          button: "Nothing beyond `onClick`.",
          submit: "Submits the form. A native button does this by default, but this one does not.",
          reset: "Puts the fields back to their first values.",
        },
        default: "button",
      },
      disabled: { type: "boolean", default: "false", does: "Fades it to half, ignores presses and takes it out of the Tab order." },
      focusableWhenDisabled: {
        type: "boolean",
        default: "false",
        does: "Keeps a disabled button in the Tab order, so focus stays put when a press turns it off.",
      },
      render: { type: "ReactElement", does: "Draws the button as another element or component, which gets its look and behavior." },
      nativeButton: {
        type: "boolean",
        default: "true",
        does: "Set it to `false` when `render` is not a `button` element. It then gets the button role, and Enter and Space work on it.",
      },
    },
  },
  "buttonVariants()": {
    does: "Returns the class names of a button, for a link that should look like one.",
    props: {
      variant: { type: "string", default: '"default"', does: "Any `variant` of Button." },
      size: { type: "string", default: '"default"', does: "Any `size` of Button." },
      width: { type: "string", default: '"auto"', does: "Any `width` of Button." },
      shape: { type: "string", default: '"default"', does: "Any `shape` of Button." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/button")>;
