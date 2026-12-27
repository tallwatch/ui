import type { ApiDoc } from "../component-doc";

export default {
  Panel: {
    does: "The tinted frame around the header, the body and the footer.",
    props: {
      size: {
        values: {
          default: "For a section of a page.",
          sm: "A tighter header, for a side column or a popup.",
        },
        default: "default",
      },
    },
  },
  PanelHeader: { does: "The row above the body: the heading on the left, the actions on the right." },
  PanelHeading: { does: "Holds the title and the description." },
  PanelTitle: { does: "The section's name, as an `h3` cut to one line." },
  PanelDescription: { does: "A muted line under the title." },
  PanelActions: {
    does: "Buttons and selects at the end of the header, made 28px tall. Put plain text, such as a count, in a `span`.",
    props: {
      layout: {
        values: {
          default: "One row, which wraps when it runs out of room.",
          "stack-mobile": "A column on phones, and a row from 640px up.",
        },
        default: "default",
      },
    },
  },
  PanelContent: {
    does: "The raised surface that holds the content. It cuts off anything that sticks out.",
    props: {
      padding: {
        values: {
          default: "16px, for forms and text.",
          sm: "12px, for a chart, which has space of its own.",
          none: "No space, for tables and lists.",
        },
        default: "default",
      },
      stack: {
        values: {
          none: "Leaves the layout to the children.",
          sm: "A column with 12px gaps, for short lines.",
          md: "A column with 16px gaps.",
          lg: "A column with 24px gaps, for form fields.",
        },
        default: "none",
      },
    },
  },
  PanelFooter: {
    does: "The buttons of a form, on the right. Put text in a `div`, to line it up with the body.",
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/panel")>;
