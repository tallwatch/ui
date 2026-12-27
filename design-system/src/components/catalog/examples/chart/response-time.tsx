"use client";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const REGIONS = {
  fra1: { label: "Frankfurt", color: "var(--chart-1)" },
  sgp1: { label: "Singapore", color: "var(--chart-2)" },
} satisfies ChartConfig;

const wobble = (i: number) => Math.sin(i * 0.4) * 14 + Math.sin(i * 2.3) * 9;

// Singapore sent no results from 03:30 to 05:00.
const ROWS = Array.from({ length: 48 }, (_, i) => ({
  time: `${Math.floor(i / 2)}:${i % 2 ? "30" : "00"}`.padStart(5, "0"),
  fra1: Math.round(180 + wobble(i)),
  sgp1: i > 6 && i < 11 ? null : Math.round(378 + wobble(i + 9) * 2),
}));

export default function ResponseTime() {
  return (
    <ChartContainer config={REGIONS} height="md">
      <LineChart data={ROWS} aria-label="Storefront response time today">
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          minTickGap={48}
        />
        <YAxis unit=" ms" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="fra1"
          stroke="var(--color-fra1)"
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
        <Line
          dataKey="sgp1"
          stroke="var(--color-sgp1)"
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
