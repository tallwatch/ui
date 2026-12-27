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
  failed: { label: "Failed checks", color: "var(--status-down)" },
} satisfies ChartConfig;

const ROWS = [
  { region: "Frankfurt", failed: 11 },
  { region: "Ashburn", failed: 12 },
  { region: "Hillsboro", failed: 10 },
  { region: "Singapore", failed: 11 },
  { region: "Sydney", failed: 0 },
];

export default function FailedChecks() {
  return (
    <ChartContainer config={CONFIG} height="sm">
      <BarChart data={ROWS} aria-label="Failed checks by region">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="region" tickLine={false} axisLine={false} />
        <YAxis
          width={24}
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartBar
          dataKey="failed"
          fill="var(--color-failed)"
          radius={3}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartContainer>
  );
}
