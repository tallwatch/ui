"use client";

import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";

const MONITORS = [
  { name: "Storefront", state: "up" },
  { name: "Checkout API", state: "degraded" },
  { name: "Product search", state: "down" },
  { name: "Order queue worker", state: "paused" },
  { name: "Image CDN", state: "maintenance" },
  { name: "Gift card API", state: "unknown" },
] as const;

export default function MonitorStates() {
  return (
    <ul className="flex w-full max-w-xs flex-col gap-3 text-sm">
      {MONITORS.map(({ name, state }) => (
        <li key={name} className="flex items-center justify-between">
          {name}
          <Badge variant={state}>{STATE_LABEL[state]}</Badge>
        </li>
      ))}
    </ul>
  );
}
