"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";

const RANGES = [
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
];
const UPTIME: Record<string, string> = {
  "24h": "100%",
  "7d": "99.98%",
  "30d": "99.95%",
};

export default function UptimeRange() {
  const [range, setRange] = useState("7d");

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4">
      <p aria-live="polite" className="text-sm">
        Storefront uptime: {UPTIME[range]}
      </p>
      <SegmentedControl
        size="sm"
        aria-label="Time range"
        value={range}
        onValueChange={setRange}
        options={RANGES}
      />
    </div>
  );
}
