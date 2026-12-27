"use client";

import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";
import { useState } from "react";

const OPTIONS = [
  { value: "10", label: "Every 10 seconds (Pro)", locked: true },
  { value: "30", label: "Every 30 seconds" },
  { value: "60", label: "Every minute" },
  { value: "300", label: "Every 5 minutes" },
];

export default function CheckInterval() {
  const [interval, setInterval] = useState<string | null>("60");

  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="interval">Check interval</FieldLabel>
        <Select items={OPTIONS} value={interval} onValueChange={setInterval}>
          <SelectTrigger id="interval" width="full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {OPTIONS.map(({ value, label, locked }) => (
              <SelectItem key={value} value={value} disabled={locked}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
