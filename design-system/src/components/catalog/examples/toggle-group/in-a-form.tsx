"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";

const LENGTHS = [
  { value: "1", label: "1 hour" },
  { value: "4", label: "4 hours" },
  { value: "24", label: "1 day" },
];

export default function MaintenanceLength() {
  const [hours, setHours] = useState("1");

  return (
    <div className="flex flex-col items-start gap-2">
      <span id="maintenance-length" className="text-sm font-medium">
        Maintenance length
      </span>
      <SegmentedControl
        aria-labelledby="maintenance-length"
        value={hours}
        onValueChange={setHours}
        options={LENGTHS}
      />
    </div>
  );
}
