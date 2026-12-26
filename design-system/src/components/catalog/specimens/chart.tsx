"use client";

import {
  type ChartConfig,
  ChartBar,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import { BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { SpecimenSection } from "../specimen-layout";
import { ChartKindSections } from "./chart-kinds";
import { REGION_OPTIONS, responseMs } from "./fixtures";

// One day of the Storefront, a point every half hour. Afternoons are busier, so a little slower.
const RESPONSE = Array.from({ length: 48 }, (_, i) => {
  const busy = 1 + Math.max(0, 1 - Math.abs(i / 2 - 15) / 7) * 0.2;
  return {
    time: `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
    fra1: responseMs(180 * busy, i),
    sgp1: i > 6 && i < 11 ? null : responseMs(378 * busy, i + 100),
  };
});

const LINE_CONFIG = {
  fra1: { label: "Frankfurt", color: "var(--chart-1)" },
  sgp1: { label: "Singapore", color: "var(--chart-2)" },
} satisfies ChartConfig;

const DOWN = REGION_OPTIONS.map(({ label }, i) => ({ region: label, down: [11, 12, 10, 11, 0, 0][i] }));
const BAR_CONFIG = {
  down: { label: "Down checks", color: "var(--status-down)" },
} satisfies ChartConfig;

const LINE_CODE = `import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const config = {
  fra1: { label: "Frankfurt", color: "var(--chart-1)" },
  sgp1: { label: "Singapore", color: "var(--chart-2)" },
} satisfies ChartConfig;

<ChartContainer config={config} height="md">
  <LineChart data={rows}>
    <XAxis dataKey="time" />
    <YAxis unit=" ms" />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Line dataKey="fra1" stroke="var(--color-fra1)" dot={false} />
    <Line dataKey="sgp1" stroke="var(--color-sgp1)" dot={false} />
  </LineChart>
</ChartContainer>`;

const BAR_CODE = `<ChartContainer config={{ down: { label: "Down checks", color: "var(--status-down)" } }} height="sm">
  <BarChart data={rows}>
    <XAxis dataKey="region" />
    <YAxis allowDecimals={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartBar dataKey="down" fill="var(--color-down)" radius={3} isAnimationActive={false} />
  </BarChart>
</ChartContainer>`;

export default function ChartSpecimen() {
  return (
    <>
      <SpecimenSection
        title="Lines with a gap"
        note="Singapore sent no results from 03:30 to 05:30, so its line breaks there. It never drops to zero."
        align="stretch"
        code={LINE_CODE}
      >
        <ChartContainer config={LINE_CONFIG} height="md">
          <LineChart data={RESPONSE}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="time" tickLine={false} axisLine={false} interval={11} />
            <YAxis tickLine={false} axisLine={false} unit=" ms" domain={[0, 800]} ticks={[0, 200, 400, 600, 800]} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line dataKey="fra1" stroke="var(--color-fra1)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
            <Line dataKey="sgp1" stroke="var(--color-sgp1)" strokeWidth={1.5} dot={false} isAnimationActive={false} />
          </LineChart>
        </ChartContainer>
      </SpecimenSection>
      <SpecimenSection
        title="Bars"
        note="Checks that failed in each region during one 11-minute outage. Hover a bar and the rest fade."
        align="stretch"
        code={BAR_CODE}
      >
        <ChartContainer config={BAR_CONFIG} height="sm">
          <BarChart data={DOWN} margin={{ top: 8, right: 8, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="region" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={24} allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartBar dataKey="down" fill="var(--color-down)" radius={3} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
      </SpecimenSection>
      <ChartKindSections />
    </>
  );
}
