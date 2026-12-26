"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { UsageMeter } from "@tallwatch/ui/primitives/usage-meter";
import { useState } from "react";
import { SpecimenSection } from "./specimen-layout";
import { RANGE_OPTIONS } from "./specimens/fixtures";

const ELEVATIONS = [
  { name: "shadow-sm (cards)", className: "flex h-16 items-end rounded-xl border bg-card p-2 shadow-sm" },
  { name: "shadow-xs (controls)", className: "flex h-16 items-end rounded-md border bg-popover p-2 shadow-xs" },
  { name: "shadow-md (popovers)", className: "flex h-16 items-end rounded-md bg-popover p-2 shadow-md" },
  { name: "shadow-xs (fields)", className: "flex h-16 items-end rounded-md border border-input p-2 shadow-xs dark:bg-input/30" },
] as const;

export function SpecimenFoundations() {
  const [range, setRange] = useState(RANGE_OPTIONS[0].value);
  return (
    <>
      <SpecimenSection title="Surfaces" note="Each shadow belongs to one kind of surface." align="stretch">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ELEVATIONS.map((e) => (
            <div key={e.name} className={e.className}>
              <span className="text-xs text-muted-foreground">{e.name}</span>
            </div>
          ))}
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="Tray and segment"
        note="The tray has an inner shadow and the part on top has a small one, as in the segmented control and the usage meter."
        align="stretch"
      >
        <SegmentedControl aria-label="Time range" value={range} onValueChange={setRange} options={RANGE_OPTIONS} />
        <div className="w-full max-w-sm">
          <UsageMeter label="Monitors" value={6} max={10} unit="monitors" />
        </div>
      </SpecimenSection>
    </>
  );
}
