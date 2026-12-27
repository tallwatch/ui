"use client";

import { ChartContainer } from "@tallwatch/ui/primitives/chart";
import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import { StackedColumns } from "@tallwatch/ui/primitives/stacked-columns";
import type { ComponentProps } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Variant = NonNullable<ComponentProps<typeof ChartSkeleton>["variant"]>;

const CONTROLS = {
  variant: keysOf<Variant>({ area: true, bar: true }),
  loading: [true, false],
} as const;

const CONFIG = { ms: { label: "Response time", color: "var(--chart-1)" } };
const ROWS = [
  { time: "09:00", ms: 182 },
  { time: "11:00", ms: 196 },
  { time: "13:00", ms: 174 },
  { time: "15:00", ms: 231 },
  { time: "17:00", ms: 208 },
];

const COLUMNS = Array.from({ length: 24 }, (_, hour) => {
  const down = hour === 14 ? 12 : 0;
  const up = 60 - down;
  const label = `${hour}:00, ${up} up, ${down} down`;
  return {
    key: label,
    label,
    tooltip: label,
    segments: [
      { key: "down", label: "Down", value: down, display: `${down}`, fill: "bg-status-down" },
      { key: "up", label: "Up", value: up, display: `${up}`, fill: "bg-status-up" },
    ],
  };
});

const areaCode = (loading: boolean) => `import { ChartContainer } from "@tallwatch/ui/primitives/chart";
import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

const loading = ${loading};
const config = { ms: { label: "Response time", color: "var(--chart-1)" } };
const rows = [
${ROWS.map(({ time, ms }) => `  { time: "${time}", ms: ${ms} },`).join("\n")}
];

<div className="w-full">
  {loading ? (
    <ChartSkeleton />
  ) : (
    <ChartContainer config={config} height="lg">
      <AreaChart data={rows} aria-label="Storefront response time">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="time" tickLine={false} axisLine={false} />
        <Area
          dataKey="ms"
          stroke="var(--color-ms)"
          fill="var(--color-ms)"
          fillOpacity={0.2}
        />
      </AreaChart>
    </ChartContainer>
  )}
</div>`;

const barCode = (loading: boolean) => `import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import { StackedColumns } from "@tallwatch/ui/primitives/stacked-columns";

const loading = ${loading};
const columns = Array.from({ length: 24 }, (_, hour) => {
  const down = hour === 14 ? 12 : 0;
  const up = 60 - down;
  const label = \`\${hour}:00, \${up} up, \${down} down\`;
  return {
    key: label,
    label,
    tooltip: label,
    segments: [
      {
        key: "down",
        label: "Down",
        value: down,
        display: \`\${down}\`,
        fill: "bg-status-down",
      },
      {
        key: "up",
        label: "Up",
        value: up,
        display: \`\${up}\`,
        fill: "bg-status-up",
      },
    ],
  };
});

<div className="w-full">
  {loading ? (
    <ChartSkeleton variant="bar" />
  ) : (
    <div className="flex flex-col gap-2 text-xs">
      <StackedColumns label="Checks today" columns={columns} />
      <div className="flex justify-between text-muted-foreground">
        <span>0:00</span>
        <span>12:00</span>
        <span>23:00</span>
      </div>
      <div className="flex justify-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-status-down" />
          Down
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-status-up" />
          Up
        </span>
      </div>
    </div>
  )}
</div>`;

const CHARTS = {
  area: (
    <ChartContainer config={CONFIG} height="lg">
      <AreaChart data={ROWS} aria-label="Storefront response time">
        <CartesianGrid vertical={false} />
        <XAxis dataKey="time" tickLine={false} axisLine={false} />
        <Area dataKey="ms" stroke="var(--color-ms)" fill="var(--color-ms)" fillOpacity={0.2} />
      </AreaChart>
    </ChartContainer>
  ),
  bar: (
    <div className="flex flex-col gap-2 text-xs">
      <StackedColumns label="Checks today" columns={COLUMNS} />
      <div className="flex justify-between text-muted-foreground">
        <span>0:00</span>
        <span>12:00</span>
        <span>23:00</span>
      </div>
      <div className="flex justify-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-status-down" />
          Down
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-status-up" />
          Up
        </span>
      </div>
    </div>
  ),
};

export default function ChartSkeletonPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { variant, loading }) => (variant === "bar" ? barCode : areaCode)(loading)}
    >
      {({ variant, loading }) => (
        <div className="w-full">{loading ? <ChartSkeleton variant={variant} /> : CHARTS[variant]}</div>
      )}
    </Playground>
  );
}
