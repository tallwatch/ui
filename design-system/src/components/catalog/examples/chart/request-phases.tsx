"use client";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import type { CSSProperties } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const PHASES: ChartConfig = {
  dns: { label: "DNS", color: "var(--chart-1)" },
  connect: { label: "Connect", color: "var(--chart-2)" },
  tls: { label: "TLS", color: "var(--chart-3)" },
  wait: { label: "Wait", color: "var(--chart-4)" },
};

const wobble = (i: number) => Math.sin(i * 0.5) + Math.sin(i * 2.3) * 0.7;

const ROWS = Array.from({ length: 30 }, (_, i) => ({
  time: `09:${String(i * 2).padStart(2, "0")}`,
  dns: Math.round(11 + wobble(i)),
  connect: Math.round(29 + wobble(i + 5) * 2),
  tls: Math.round(36 + wobble(i + 11) * 3),
  wait: Math.round(92 + wobble(i + 17) * 8),
}));

function PhaseRow({ phase, ms }: { phase: string; ms: string }) {
  return (
    <>
      <span
        className="size-2.5 rounded-xs bg-(--swatch)"
        style={{ "--swatch": PHASES[phase]?.color } as CSSProperties}
      />
      <span className="text-muted-foreground">{PHASES[phase]?.label}</span>
      <span className="ms-auto ps-3 font-medium tabular-nums">{ms} ms</span>
    </>
  );
}

export default function RequestPhases() {
  return (
    <ChartContainer config={PHASES} height="md">
      <AreaChart data={ROWS} aria-label="Checkout API request phases">
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          minTickGap={32}
        />
        <YAxis unit=" ms" tickLine={false} axisLine={false} />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(time) => `Today, ${time}`}
              formatter={(value, name) => (
                <PhaseRow phase={String(name)} ms={String(value)} />
              )}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        {Object.keys(PHASES).map((phase) => (
          <Area
            key={phase}
            dataKey={phase}
            stackId="phases"
            stroke={`var(--color-${phase})`}
            fill={`var(--color-${phase})`}
            fillOpacity={0.25}
            isAnimationActive={false}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
}
