"use client";

import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { type ComponentProps, useState } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Size = NonNullable<ComponentProps<typeof SegmentedControl>["size"]>;

const CONTROLS = {
  size: keysOf<Size>({ default: true, sm: true }),
  fit: [false, true],
  disabled: [false, true],
} as const;

const OPTIONS = [
  { value: "all", label: "All" },
  { value: "down", label: "Down" },
  { value: "paused", label: "Paused" },
];

const code = (props: string) => `import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";

<SegmentedControl${props}
  aria-label="Filter monitors"
  value={filter}
  onValueChange={setFilter}
  options={[
    { value: "all", label: "All" },
    { value: "down", label: "Down" },
    { value: "paused", label: "Paused" },
  ]}
/>`;

export default function SegmentedControlPlayground() {
  const [filter, setFilter] = useState("all");
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <SegmentedControl {...props} aria-label="Filter monitors" value={filter} onValueChange={setFilter} options={OPTIONS} />
      )}
    </Playground>
  );
}
