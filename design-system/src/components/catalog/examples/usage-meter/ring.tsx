"use client";

import { RingMeter } from "@tallwatch/ui/primitives/usage-meter";

const READINGS = [
  { label: "CPU", value: 34, figure: "34%" },
  { label: "Memory", value: 81, figure: "81%" },
  { label: "Disk", value: 100, figure: "100%" },
  { label: "Network in", value: 92, figure: "1.2 MB/s", of: "24h peak" },
  { label: "Swap", value: null, figure: "No data" },
];

export default function ServerNow() {
  return (
    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
      {READINGS.map(({ label, value, figure, of }) => (
        <div key={label} className="flex items-center gap-3">
          <RingMeter label={label} value={value} of={of} />
          <div className="text-sm">
            <div className="font-medium tabular-nums">{figure}</div>
            <div className="text-muted-foreground">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
