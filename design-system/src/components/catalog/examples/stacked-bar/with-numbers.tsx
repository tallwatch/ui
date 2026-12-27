"use client";

import { cn } from "@tallwatch/ui/lib/cn";
import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";

const TYPES = [
  { key: "http", label: "Website", value: 17, fill: "bg-chart-1" },
  { key: "heartbeat", label: "Cron job", value: 5, fill: "bg-chart-2" },
  { key: "tcp", label: "Port", value: 4, fill: "bg-chart-3" },
  { key: "dns", label: "DNS record", value: 2, fill: "bg-chart-4" },
];

export default function MonitorsByType() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <StackedBar
        segments={TYPES.map((type) => ({
          ...type,
          display: String(type.value),
        }))}
      />
      <dl className="flex flex-col gap-2 text-sm">
        {TYPES.map(({ key, label, value, fill }) => (
          <div key={key} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-xs", fill)} />
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="ms-auto font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
