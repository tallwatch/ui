"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";

const REGIONS = [
  { value: "fra1", label: "Frankfurt" },
  { value: "iad1", label: "Ashburn" },
  { value: "sgp1", label: "Singapore" },
];

export default function NothingPicked() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Select items={REGIONS}>
        <SelectTrigger width="full" aria-label="Region">
          <SelectValue placeholder="Select a region" />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={[]} disabled>
        <SelectTrigger width="full" aria-label="Alert channel">
          <SelectValue placeholder="No channels yet" />
        </SelectTrigger>
      </Select>
    </div>
  );
}
