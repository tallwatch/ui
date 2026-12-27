"use client";

import {
  type ChartConfig,
  ChartBar,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import { BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const CONFIG = {
  ms: { label: "Average (ms)", color: "var(--chart-1)" },
} satisfies ChartConfig;

const ROWS = [
  { monitor: "Checkout API with gift cards", ms: 412 },
  { monitor: "Product search", ms: 268 },
  { monitor: "Storefront", ms: 184 },
  { monitor: "Image CDN", ms: 48 },
];

export default function SlowestMonitors() {
  return (
    <ChartContainer config={CONFIG} height="sm">
      <BarChart
        layout="vertical"
        data={ROWS}
        aria-label="Average response time by monitor"
      >
        <CartesianGrid horizontal={false} />
        <XAxis type="number" unit=" ms" tickLine={false} axisLine={false} />
        <YAxis
          type="category"
          dataKey="monitor"
          width={112}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartBar
          dataKey="ms"
          fill="var(--color-ms)"
          radius={3}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartContainer>
  );
}
