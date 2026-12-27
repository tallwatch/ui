"use client";

import { StackedColumns } from "@tallwatch/ui/primitives/stacked-columns";
import { useState } from "react";

const SERIES = [
  { key: "down", label: "Down", fill: "bg-status-down" },
  { key: "degraded", label: "Degraded", fill: "bg-status-degraded" },
  { key: "up", label: "Up", fill: "bg-status-up" },
] as const;

const OUTAGE: Record<number, { down: number; degraded: number }> = {
  9: { down: 0, degraded: 1 },
  24: { down: 12, degraded: 3 },
  25: { down: 20, degraded: 5 },
  26: { down: 12, degraded: 3 },
};

// 12:00 to 15:00, 5 minutes to a column, 30 checks in each.
const BUCKETS = Array.from({ length: 36 }, (_, i) => {
  const { down, degraded } = OUTAGE[i] ?? { down: 0, degraded: 0 };
  const minutes = String((i % 12) * 5).padStart(2, "0");
  const time = `${12 + Math.floor(i / 12)}:${minutes}`;
  return { time, down, degraded, up: 30 - down - degraded };
});

const describe = (b: (typeof BUCKETS)[number]) =>
  `${b.time}: ${b.up} up, ${b.degraded} degraded, ${b.down} down`;

export default function ChecksOverTime() {
  const [picked, setPicked] = useState(BUCKETS[25]);

  return (
    <div className="flex flex-col gap-3 text-sm">
      <StackedColumns
        label="Checks over time"
        columns={BUCKETS.map((bucket) => ({
          key: bucket.time,
          label: describe(bucket),
          tooltip: describe(bucket),
          onSelect: () => setPicked(bucket),
          segments: SERIES.map((series) => ({
            ...series,
            value: bucket[series.key],
            display: String(bucket[series.key]),
          })),
        }))}
      />
      <p role="status" className="text-muted-foreground">
        {describe(picked)}
      </p>
    </div>
  );
}
