"use client";

import {
  Panel,
  PanelActions,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";
import { useState } from "react";

const RANGES = [
  { value: "24h", label: "Last 24 hours", checkout: 412, search: 268 },
  { value: "7d", label: "Last 7 days", checkout: 385, search: 251 },
  { value: "30d", label: "Last 30 days", checkout: 391, search: 240 },
];

export default function ResponseTime() {
  const [range, setRange] = useState<string | null>("24h");
  const shown = RANGES.find(({ value }) => value === range) ?? RANGES[0];

  return (
    <Panel>
      <PanelHeader>
        <PanelHeading>
          <PanelTitle>Response time</PanelTitle>
        </PanelHeading>
        <PanelActions>
          <Select items={RANGES} value={range} onValueChange={setRange}>
            <SelectTrigger
              variant="secondary"
              size="sm"
              aria-label="Time range"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {RANGES.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </PanelActions>
      </PanelHeader>
      <PanelContent padding="none">
        <dl className="divide-y divide-border text-sm">
          <div className="flex justify-between px-4 py-3">
            <dt>Checkout API</dt>
            <dd className="tabular-nums">{shown.checkout} ms</dd>
          </div>
          <div className="flex justify-between px-4 py-3">
            <dt>Product search</dt>
            <dd className="tabular-nums">{shown.search} ms</dd>
          </div>
        </dl>
      </PanelContent>
    </Panel>
  );
}
