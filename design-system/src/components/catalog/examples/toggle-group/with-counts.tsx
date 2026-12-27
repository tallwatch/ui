"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";

const MONITORS = [
  { name: "Storefront", up: true },
  { name: "Checkout API", up: true },
  { name: "Product search", up: true },
  { name: "Image CDN", up: false },
];
const down = MONITORS.filter((monitor) => !monitor.up);
const OPTIONS = [
  { value: "all", label: "All", count: MONITORS.length },
  { value: "down", label: "Needs attention", count: down.length },
];

export default function MonitorFilter() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? MONITORS : down;

  return (
    <div className="flex flex-col items-start gap-3">
      <SegmentedControl
        fit
        size="sm"
        aria-label="Filter monitors"
        value={filter}
        onValueChange={setFilter}
        options={OPTIONS}
      />
      <ul className="min-h-24 text-sm/6">
        {shown.map(({ name }) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
