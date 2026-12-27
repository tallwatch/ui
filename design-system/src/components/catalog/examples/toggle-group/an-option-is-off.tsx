"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";

const REASON = "The Pro plan keeps 90 days of history";
const RANGES = [
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "90d", label: "90d", disabledReason: REASON },
];

export default function HistoryRange() {
  const [range, setRange] = useState("30d");

  return (
    <div className="flex flex-col items-center gap-2">
      <SegmentedControl
        aria-label="History range"
        value={range}
        onValueChange={setRange}
        options={RANGES}
      />
      <p className="text-sm text-muted-foreground">{REASON}.</p>
    </div>
  );
}
