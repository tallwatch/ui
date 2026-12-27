"use client";

import {
  ChartBar,
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import type { ComponentProps } from "react";
import { Area, AreaChart, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

// "fill" needs a parent with a height of its own.
type Height = Exclude<NonNullable<ComponentProps<typeof ChartContainer>["height"]>, "fill">;

const CONTROLS = {
  chart: ["line", "area", "bar"],
  height: keysOf<Height>({ sm: true, md: true, lg: true }),
  ChartLegend: [true, false],
} as const;

const CONFIG = {
  fra1: { label: "Frankfurt", color: "var(--chart-1)" },
  sgp1: { label: "Singapore", color: "var(--chart-2)" },
} satisfies ChartConfig;
const REGIONS = Object.keys(CONFIG);

const ROWS = [
  { time: "09:00", fra1: 182, sgp1: 371 },
  { time: "10:00", fra1: 196, sgp1: 402 },
  { time: "11:00", fra1: 174, sgp1: 388 },
  { time: "12:00", fra1: 231, sgp1: 415 },
  { time: "13:00", fra1: 208, sgp1: 379 },
  { time: "14:00", fra1: 187, sgp1: 366 },
];

const COLOR = `{\`var(--color-\${region})\`}`;
const CHARTS = {
  line: { root: "LineChart", mark: "Line", look: [`stroke=${COLOR}`, "dot={false}"] },
  area: { root: "AreaChart", mark: "Area", look: [`stroke=${COLOR}`, `fill=${COLOR}`, "fillOpacity={0.2}"] },
  bar: { root: "BarChart", mark: "ChartBar", look: [`fill=${COLOR}`, "radius={3}"] },
};

type Values = { chart: keyof typeof CHARTS; height: Height; ChartLegend: boolean };

function code(_: string, { chart, height, ChartLegend: legend }: Values) {
  const { root, mark, look } = CHARTS[chart];
  const parts = [
    chart === "bar" && "ChartBar",
    "ChartContainer",
    ...(legend ? ["ChartLegend", "ChartLegendContent"] : []),
    ...["ChartTooltip", "ChartTooltipContent"],
  ];
  const recharts = [chart !== "bar" && mark, root, "CartesianGrid", "XAxis", "YAxis"];
  const rows = ROWS.map((row) => `  { time: "${row.time}", fra1: ${row.fra1}, sgp1: ${row.sgp1} },`);
  return `import {
  ${parts.filter(Boolean).join(",\n  ")},
} from "@tallwatch/ui/primitives/chart";
import { ${recharts.filter(Boolean).join(", ")} } from "recharts";

const config = {
  fra1: { label: "Frankfurt", color: "var(--chart-1)" },
  sgp1: { label: "Singapore", color: "var(--chart-2)" },
};
const rows = [
${rows.join("\n")}
];

<ChartContainer config={config} height="${height}">
  <${root} data={rows} aria-label="Storefront response time">
    <CartesianGrid vertical={false} />
    <XAxis dataKey="time" tickLine={false} axisLine={false} />
    <YAxis unit=" ms" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />${legend ? "\n    <ChartLegend content={<ChartLegendContent />} />" : ""}
    {Object.keys(config).map((region) => (
      <${mark}
        key={region}
        dataKey={region}
        ${look.join("\n        ")}
        isAnimationActive={false}
      />
    ))}
  </${root}>
</ChartContainer>`;
}

const MARKS = {
  line: (region: string) => (
    <Line key={region} dataKey={region} stroke={`var(--color-${region})`} dot={false} isAnimationActive={false} />
  ),
  area: (region: string) => (
    <Area
      key={region}
      dataKey={region}
      stroke={`var(--color-${region})`}
      fill={`var(--color-${region})`}
      fillOpacity={0.2}
      isAnimationActive={false}
    />
  ),
  bar: (region: string) => (
    <ChartBar key={region} dataKey={region} fill={`var(--color-${region})`} radius={3} isAnimationActive={false} />
  ),
};
const ROOTS = { line: LineChart, area: AreaChart, bar: BarChart };

export default function ChartPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ chart, height, ChartLegend: legend }) => {
        const Root = ROOTS[chart];
        return (
          <ChartContainer config={CONFIG} height={height}>
            <Root key={chart} data={ROWS} aria-label="Storefront response time">
              <CartesianGrid vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} />
              <YAxis unit=" ms" tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              {legend ? <ChartLegend content={<ChartLegendContent />} /> : null}
              {REGIONS.map(MARKS[chart])}
            </Root>
          </ChartContainer>
        );
      }}
    </Playground>
  );
}
