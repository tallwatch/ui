import type { ApiDoc } from "../component-doc";

export default {
  ChartContainer: {
    does: "Sizes the chart, and holds the labels and colors of its series.",
    props: {
      config: {
        type: "Record<string, { label?: ReactNode; color?: string }>",
        required: true,
        does: "One entry per series, under its `dataKey`. The color of `fra1` becomes `var(--color-fra1)`, so use only letters, digits and dashes in a key.",
      },
      height: {
        does: "Without it, the chart keeps a 16:9 shape.",
        values: {
          sm: "192px.",
          md: "256px.",
          lg: "288px, the height of the area skeleton.",
          fill: "As tall as its parent, which needs a height of its own.",
        },
      },
      children: {
        type: "ReactElement",
        required: true,
        does: "One Recharts chart, such as `LineChart`, without a width or height of its own.",
      },
    },
  },
  ChartTooltip: {
    does: "The Recharts `Tooltip`, which decides when and where the box shows.",
    props: {
      content: { type: "ReactElement", does: "Pass a `ChartTooltipContent`, or you get the unstyled Recharts box." },
      cursor: { type: "boolean", default: "true", does: "Marks the point you are on with a line, or with a column behind bars." },
      defaultIndex: { type: "number", does: "Shows the tooltip for this row before anyone points at the chart." },
    },
  },
  ChartTooltipContent: {
    does: "The box: a heading, then a color swatch, label and value for each series.",
    props: {
      hideLabel: { type: "boolean", default: "false", does: "Leaves out the heading." },
      labelFormatter: {
        type: "(label: ReactNode, payload: Payload[]) => ReactNode",
        does: "Writes the heading. For x values that are numbers, read `payload[0].payload`, because `label` is then the label of the first series.",
      },
      formatter: {
        type: "(value, name, item, index, row) => ReactNode",
        does: "Draws a whole series row. `name` is the `dataKey`.",
      },
      nameKey: { type: "string", does: "The field in your rows that holds the `config` key, for a chart with one color per row, such as a pie." },
    },
  },
  ChartLegend: {
    does: "The Recharts `Legend`, with the series in the order you declare them.",
    props: {
      content: { type: "ReactElement", does: "Pass a `ChartLegendContent`, or you get the unstyled Recharts list." },
      verticalAlign: {
        values: { top: "Above the chart.", middle: "Over the middle of the chart.", bottom: "Below the chart." },
        default: "bottom",
      },
    },
  },
  ChartLegendContent: {
    does: "A row with a color swatch and label for each series.",
    props: {
      nameKey: { type: "string", does: "The field in your rows that holds the `config` key, as in `ChartTooltipContent`." },
    },
  },
  ChartBar: {
    does: "The Recharts `Bar`, which fades the others while you point at one.",
    props: {
      dataKey: { type: "string", does: "The field that sets the length of the bar." },
      fill: { type: "string", does: "The color, such as `var(--color-failed)`." },
      radius: { type: "number | [number, number, number, number]", default: "0", does: "Rounds the corners, in pixels. Four numbers set each corner." },
      maxBarSize: { type: "number", default: "20", does: "The widest a bar may be, in pixels." },
      stackId: { type: "string", does: "Stacks bars that have the same id." },
      isAnimationActive: { type: 'boolean | "auto"', default: '"auto"', does: "Grows the bars when the data changes. Turn it off for data that refreshes." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/chart")>;
