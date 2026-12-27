import type { ApiDoc } from "../component-doc";

export default {
  SelectionBar: {
    does: "A bar fixed to the bottom of the screen. It has no open state.",
    props: {
      count: { required: true, type: "number", does: "How many are selected." },
      totalCount: { required: true, type: "number", does: "How many could be selected, on every page." },
      allSelected: { required: true, type: "boolean", does: "Hides the Select all button." },
      onSelectAll: { required: true, type: "() => void", does: "Runs when someone presses Select all, which phones do not show." },
      onClear: { required: true, type: "() => void", does: "Runs when someone presses the clear button. Empty the selection here." },
      busy: { type: "boolean", default: "false", does: "Disables Select all and the clear button." },
      label: { required: true, type: "string", does: "The name screen readers give the bar. It is not shown." },
      children: { required: true, type: "ReactNode", does: "Your actions, as small buttons that are joined into one group." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/selection-bar")>;
