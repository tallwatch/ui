"use client";

import { type MonitorState, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";
import type { ReactElement } from "react";

const ORDER: MonitorState[] = ["down", "degraded", "up", "paused", "unknown"];

const FILL: Record<MonitorState, string> = {
  down: "bg-status-down",
  degraded: "bg-status-degraded",
  up: "bg-status-up",
  paused: "bg-status-paused",
  unknown: "bg-status-unknown",
};

export function FleetStateBar({
  counts,
  link,
}: {
  counts: Partial<Record<MonitorState, number>>;
  link?: (state: MonitorState) => ReactElement;
}) {
  if (!ORDER.some((s) => (counts[s] ?? 0) > 0)) return null;
  return (
    <StackedBar
      label="Monitors by state"
      segments={ORDER.map((s) => ({
        key: s,
        label: STATE_LABEL[s],
        value: counts[s] ?? 0,
        display: (counts[s] ?? 0).toLocaleString(),
        fill: FILL[s],
        render: link?.(s),
      }))}
    />
  );
}
