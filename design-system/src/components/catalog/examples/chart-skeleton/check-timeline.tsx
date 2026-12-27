"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import {
  StackedColumns,
  type StackedColumn,
} from "@tallwatch/ui/primitives/stacked-columns";
import { useState } from "react";

// 5 minutes to a column, 30 checks in each.
const COLUMNS: StackedColumn[] = Array.from({ length: 72 }, (_, i) => {
  const minutes = String((i % 12) * 5).padStart(2, "0");
  const time = `${9 + Math.floor(i / 12)}:${minutes}`;
  const down = i > 40 && i < 44 ? 12 : 0;
  const up = 30 - down;
  return {
    key: time,
    label: `${time}: ${up} up, ${down} down`,
    tooltip: `${time}: ${up} up, ${down} down`,
    segments: [
      {
        key: "down",
        label: "Down",
        value: down,
        display: String(down),
        fill: "bg-status-down",
      },
      {
        key: "up",
        label: "Up",
        value: up,
        display: String(up),
        fill: "bg-status-up",
      },
    ],
  };
});

export default function CheckTimeline() {
  const [pending, setPending] = useState(true);

  return (
    <div className="flex flex-col items-center gap-6">
      {pending ? (
        <ChartSkeleton variant="bar" />
      ) : (
        <div className="flex w-full flex-col gap-2 text-xs">
          <StackedColumns label="Checks over time" columns={COLUMNS} />
          <div className="flex justify-between text-muted-foreground">
            <span>9:00</span>
            <span>12:00</span>
            <span>15:00</span>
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
      <Button
        variant="outline"
        size="sm"
        onClick={() => setPending(!pending)}
      >
        {pending ? "Finish loading" : "Load again"}
      </Button>
    </div>
  );
}
