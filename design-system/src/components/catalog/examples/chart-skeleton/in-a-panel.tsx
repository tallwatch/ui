"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  type ChartConfig,
  ChartContainer,
} from "@tallwatch/ui/primitives/chart";
import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const CONFIG = {
  ms: { label: "Response time", color: "var(--chart-1)" },
} satisfies ChartConfig;

const ROWS = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, "0")}:00`,
  ms: Math.round(180 + Math.sin(i * 0.5) * 18 + Math.sin(i * 2.3) * 8),
}));

export default function ResponseTimePanel() {
  const [pending, setPending] = useState(true);

  return (
    <Panel>
      <PanelHeader>
        <PanelHeading>
          <PanelTitle>Response time</PanelTitle>
        </PanelHeading>
        <PanelActions>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPending(!pending)}
          >
            {pending ? "Finish loading" : "Load again"}
          </Button>
        </PanelActions>
      </PanelHeader>
      <PanelContent>
        {pending ? (
          <ChartSkeleton />
        ) : (
          <ChartContainer config={CONFIG} height="lg">
            <AreaChart data={ROWS} aria-label="Storefront response time">
              <CartesianGrid vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} />
              <YAxis unit=" ms" tickLine={false} axisLine={false} />
              <Area
                dataKey="ms"
                stroke="var(--color-ms)"
                fill="var(--color-ms)"
                fillOpacity={0.2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </PanelContent>
    </Panel>
  );
}
