import type { ApiDoc } from "../component-doc";

export default {
  Tabs: {
    does: "Holds the open tab, and stacks the row above the view.",
    props: {
      value: { type: "string", does: "The open tab, when you hold it in state or in the URL." },
      defaultValue: { type: "string", does: "The tab open at first, when the tabs hold their own state." },
      onValueChange: { type: "(value: string) => void", does: "Runs when someone opens another tab." },
      fill: { type: "boolean", default: "false", does: "Fills the height of a flex column such as a dialog. Add the padding and the scrolling inside each view." },
    },
  },
  TabsList: {
    does: "The row of tabs.",
    props: {
      "aria-label": { type: "string", does: "Names the row for screen readers." },
      activateOnFocus: { type: "boolean", default: "false", does: "Opens a tab as soon as the arrow keys reach it. Use it only when every view is ready to show." },
      loopFocus: { type: "boolean", default: "true", does: "Lets the arrow keys go from the last tab to the first." },
    },
  },
  TabsTrigger: {
    does: "One tab.",
    props: {
      value: { type: "string", required: true, does: "The name that ties the tab to its `TabsContent`." },
      disabled: { type: "boolean", default: "false", does: "Fades the tab and keeps it from opening." },
    },
  },
  TabsContent: {
    does: "The view for one tab.",
    props: {
      value: { type: "string", required: true, does: "The `value` of the tab that opens it." },
      keepMounted: { type: "boolean", default: "false", does: "Keeps the view, and what people typed in it, while it is hidden." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/tabs")>;
