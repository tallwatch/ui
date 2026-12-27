import type { ApiDoc } from "../component-doc";

export default {
  ChartSkeleton: {
    does: "Fills the width of its parent. The height is fixed by the variant.",
    props: {
      variant: {
        values: {
          area: "288px tall: a curve over grid lines, with a row for the time axis.",
          bar: "144px tall: a 96px strip of columns, with rows for the times and the legend.",
        },
        default: "area",
      },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/chart-skeleton")>;
