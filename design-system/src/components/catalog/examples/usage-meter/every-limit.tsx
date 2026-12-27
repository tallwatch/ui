"use client";

import { UsageMeter } from "@tallwatch/ui/primitives/usage-meter";

const LIMITS = [
  { label: "Monitors", value: 28, max: 100, unit: "monitors" },
  { label: "Servers", value: 17, max: 20, unit: "servers" },
  { label: "Status pages", value: 3, max: 3, unit: "pages" },
  { label: "Team", value: 6, max: 5, unit: "people" },
];

export default function EveryLimit() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {LIMITS.map((limit) => (
        <UsageMeter key={limit.label} {...limit} />
      ))}
    </div>
  );
}
