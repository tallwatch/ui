import type { ApiDoc } from "../component-doc";

export default {
  KpiGroup: {
    does: "The card around the tiles, with lines between them.",
    props: {
      columns: {
        type: "2 | 3 | 4",
        default: "4",
        does: "Tiles per row when there is room. A narrow group shows two per row with 4, and one with 2 or 3.",
      },
    },
  },
  KpiTile: {
    does: "One figure with its label, and optionally its change and a ring.",
    props: {
      label: { type: "string", required: true, does: "What the figure measures, cut to one line. It also names the ring." },
      value: {
        type: "ReactNode",
        required: true,
        does: "The figure. A number gets thousands separators, and `null` shows a dash.",
      },
      valueFormat: { type: "Intl.NumberFormatOptions", does: "How to write a `value` that is a number, such as currency or compact notation." },
      unit: { type: "string", does: "Shown after the value, smaller and muted." },
      delta: {
        type: "{ delta: number | null; unit?: string; higherIsBetter?: boolean; flatThreshold?: number; formatValue?: (abs: number) => string }",
        does: "The signed change since the previous period, or `null` for none. `higherIsBetter` is `true` and `flatThreshold` is 0.001 by default, and `formatValue` gets the number without its sign.",
      },
      meter: {
        type: "boolean | { pct: number | null; of: string }",
        default: "false",
        does: "Adds a ring. `true` reads `value` as a percentage, and turns amber from 80% and red at 100%. An object draws `pct` as a share of `of`, in one color.",
      },
      pending: { type: "boolean", default: "false", does: "Shows a skeleton for the value, and for the change when you pass `delta`." },
      title: { type: "string", does: "The amounts behind the figure, shown on hover." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/kpi-cards")>;
