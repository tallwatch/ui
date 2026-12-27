"use client";

import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";
import type { ComponentProps } from "react";

const FIGURES: Record<string, ComponentProps<typeof AnimatedNumber>> = {
  Checks: { value: 259_200 },
  "Checks, short": { value: 259_200, format: { notation: "compact" } },
  Uptime: { value: 99.9, format: { minimumFractionDigits: 2 }, suffix: "%" },
  "Response time": { value: 310, suffix: " ms" },
  "Change in orders": {
    value: 12,
    format: { signDisplay: "exceptZero" },
    suffix: "%",
  },
  Revenue: { value: 48_210, format: { style: "currency", currency: "USD" } },
};

export default function Formats() {
  return (
    <dl className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
      {Object.entries(FIGURES).map(([label, figure]) => (
        <div key={label} className="contents">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-end font-medium">
            <AnimatedNumber {...figure} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
