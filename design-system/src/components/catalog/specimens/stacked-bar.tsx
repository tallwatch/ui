"use client";

import { cn } from "@tallwatch/ui/lib/cn";
import { FleetStateBar } from "@tallwatch/ui/primitives/fleet-state-bar";
import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";
import { StackedColumns } from "@tallwatch/ui/primitives/stacked-columns";
import Link from "next/link";
import { SpecimenSection } from "../specimen-layout";

const TIMING = [
  { key: "dns", label: "DNS", value: 11, display: "11 ms", fill: "bg-chart-1" },
  { key: "connect", label: "Connect", value: 29, display: "29 ms", fill: "bg-chart-2" },
  { key: "tls", label: "TLS", value: 36, display: "36 ms", fill: "bg-chart-3" },
  { key: "ttfb", label: "TTFB", value: 92, display: "92 ms", fill: "bg-chart-4" },
  { key: "transfer", label: "Transfer", value: 12, display: "12 ms", fill: "bg-chart-5" },
];
const SERIES = [
  { key: "down", label: "Down", fill: "bg-status-down" },
  { key: "degraded", label: "Degraded", fill: "bg-status-degraded" },
  { key: "up", label: "Up", fill: "bg-status-up" },
] as const;
// 12:00 to 15:00 in 5-minute buckets: 6 regions, once a minute. From 14:02 to 14:13, 4 of them failed.
const OUTAGE: Record<number, { down: number; degraded: number }> = {
  9: { down: 0, degraded: 1 },
  24: { down: 12, degraded: 3 },
  25: { down: 20, degraded: 5 },
  26: { down: 12, degraded: 3 },
};
const COLUMNS = Array.from({ length: 36 }, (_, i) => {
  const { down, degraded } = OUTAGE[i] ?? { down: 0, degraded: 0 };
  const time = `${12 + Math.floor(i / 12)}:${String((i % 12) * 5).padStart(2, "0")}`;
  return { time, down, degraded, up: 30 - down - degraded };
});

const TIMING_CODE = `import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";

<StackedBar
  label="DNS 11 ms, Connect 29 ms, TLS 36 ms, TTFB 92 ms, Transfer 12 ms"
  segments={[
    { key: "dns", label: "DNS", value: 11, display: "11 ms", fill: "bg-chart-1" },
    { key: "connect", label: "Connect", value: 29, display: "29 ms", fill: "bg-chart-2" },
    { key: "tls", label: "TLS", value: 36, display: "36 ms", fill: "bg-chart-3" },
    { key: "ttfb", label: "TTFB", value: 92, display: "92 ms", fill: "bg-chart-4" },
    { key: "transfer", label: "Transfer", value: 12, display: "12 ms", fill: "bg-chart-5" },
  ]}
/>`;

const FLEET_CODE = `import { FleetStateBar } from "@tallwatch/ui/primitives/fleet-state-bar";

<FleetStateBar
  counts={{ up: 24, degraded: 1, down: 1, paused: 1, unknown: 1 }}
  link={(state) => <Link href={\`/monitors?state=\${state}\`} />}
/>`;

const COLUMNS_CODE = `import { StackedColumns } from "@tallwatch/ui/primitives/stacked-columns";

<StackedColumns
  label="Checks over time"
  columns={buckets.map((b) => ({
    key: b.from,
    label: \`\${b.time}: \${b.up} up, \${b.degraded} degraded, \${b.down} down\`,
    segments: [
      { key: "down", label: "Down", value: b.down, display: String(b.down), fill: "bg-status-down" },
      { key: "up", label: "Up", value: b.up, display: String(b.up), fill: "bg-status-up" },
    ],
    tooltip: <BucketTooltip bucket={b} />,
    onSelect: () => openBucket(b),
  }))}
/>`;

const EDGE_CODE = `<FleetStateBar counts={{ up: 1240, down: 1 }} />
<FleetStateBar counts={{ up: 28 }} />
<StackedBar label="No timing data" segments={[]} />`;

export default function StackedBarSpecimen() {
  return (
    <>
      <SpecimenSection title="Timing phases" note="Hover a part for its value. Leave the label out only when the same numbers are written beside the bar." align="stretch" code={TIMING_CODE}>
        <StackedBar label="DNS 11 ms, Connect 29 ms, TLS 36 ms, TTFB 92 ms, Transfer 12 ms" segments={TIMING} />
      </SpecimenSection>
      <SpecimenSection title="Monitors by state" note="Each part opens the list of monitors in that state." align="stretch" code={FLEET_CODE}>
        <FleetStateBar
          counts={{ up: 24, degraded: 1, down: 1, paused: 1, unknown: 1 }}
          link={(state) => <Link href={`#${state}`} />}
        />
      </SpecimenSection>
      <SpecimenSection title="Columns over time" note="Every check from 12:00 to 15:00, 5 minutes to a column. The red is an 11-minute outage that 4 of 6 regions saw." align="stretch" code={COLUMNS_CODE}>
        <StackedColumns
          label="Checks over time"
          columns={COLUMNS.map((column) => ({
            key: column.time,
            label: `${column.time}: ${column.up} up, ${column.degraded} degraded, ${column.down} down`,
            segments: SERIES.map((s) => ({ ...s, value: column[s.key], display: String(column[s.key]) })),
            tooltip: (
              <span className="flex flex-col gap-1 tabular-nums">
                <span className="font-medium">{column.time}</span>
                {SERIES.map((s) => (
                  <span key={s.key} className="flex items-center gap-1.5">
                    <span aria-hidden className={cn("size-2 shrink-0 rounded-xs", s.fill)} />
                    {s.label}
                    <span className="ms-auto ps-3 font-semibold">{column[s.key]}</span>
                  </span>
                ))}
              </span>
            ),
          }))}
        />
      </SpecimenSection>
      <SpecimenSection title="Uneven, single and empty" note="One monitor down still shows next to 1,240 that are up." align="stretch" code={EDGE_CODE}>
        <FleetStateBar counts={{ up: 1240, down: 1 }} />
        <FleetStateBar counts={{ up: 28 }} />
        <StackedBar label="No timing data" segments={[]} />
      </SpecimenSection>
    </>
  );
}
