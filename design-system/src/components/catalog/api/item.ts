import type { ApiDoc } from "../component-doc";

export default {
  ItemGroup: {
    does: "Stacks rows into a list.",
    props: {
      variant: {
        values: {
          default: "Rows with a gap. An `ItemSeparator` closes it.",
          outline: "One border, and a line between rows. Each `Item` has to be a direct child.",
        },
        default: "default",
      },
      role: { type: "string", default: '"list"', does: "Set it to `group` when the rows are links or buttons." },
    },
  },
  Item: {
    does: "One row. Parts that do not fit wrap onto a second line.",
    props: {
      variant: {
        values: { default: "No border or fill, for a row in a group.", outline: "Bordered, for a row that stands alone.", muted: "Filled, for the current or picked row." },
        default: "default",
      },
      size: {
        values: {
          default: "16px at the sides and 14px above and below.",
          sm: "12px at the sides and 10px above and below, for a list in a panel.",
          xs: "10px at the sides and 8px above and below, with a smaller description, for a menu or a picker.",
          flush: "No padding and no wrapping, for a table cell or another box with its own padding.",
        },
        default: "default",
      },
      render: { type: "ReactElement", does: "The element to use instead of a `div`, such as a link or a button." },
    },
  },
  ItemMedia: { does: "An icon, avatar or logo at the start." },
  ItemContent: { does: "The title and description. It takes the space that is left." },
  ItemTitle: {
    does: "The name of the thing, on one line.",
    props: {
      meta: { type: "ReactNode", does: "A short fact after the title, such as a time." },
    },
  },
  ItemDescription: {
    does: "A gray line under the title, cut after two lines.",
    props: {
      truncate: { type: "boolean", default: "false", does: "Cuts it after one line, so all rows are equally tall." },
    },
  },
  ItemActions: { does: "Buttons, a badge or an arrow at the end of the row." },
  ItemSeparator: { does: "A line between two rows of a `default` group. The `outline` group draws its own." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/item")>;
