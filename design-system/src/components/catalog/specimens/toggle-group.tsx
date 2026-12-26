"use client";

import { LayoutDashboard, LayoutList } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { RANGE_OPTIONS } from "./fixtures";

const LAYOUTS = [
  { value: "list", label: <><Icon icon={LayoutList} /><span className="sr-only">List</span></> },
  { value: "grid", label: <><Icon icon={LayoutDashboard} /><span className="sr-only">Grid</span></> },
];
const COUNTS = [
  { value: "all", label: "All", count: 9 },
  { value: "running", label: "Running", count: 8 },
  { value: "problems", label: "Problems", count: 1 },
];
const HISTORY = [
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
  { value: "90d", label: "90d", disabledReason: "Pro keeps 90 days of history" },
];

const COUNT_CODE = `<SegmentedControl
  fit
  aria-label="Status"
  value={status}
  onValueChange={setStatus}
  options={[
    { value: "all", label: "All", count: 9 },
    { value: "running", label: "Running", count: 8 },
    { value: "problems", label: "Problems", count: 1 },
  ]}
/>`;

const ICON_CODE = `<SegmentedControl
  aria-label="Layout"
  value={layout}
  onValueChange={setLayout}
  options={[
    { value: "list", label: <><Icon icon={LayoutList} /><span className="sr-only">List</span></> },
    { value: "grid", label: <><Icon icon={LayoutDashboard} /><span className="sr-only">Grid</span></> },
  ]}
/>`;

const LOCKED_CODE = `<SegmentedControl
  aria-label="History range"
  value={range}
  onValueChange={setRange}
  options={[
    { value: "24h", label: "24h" },
    { value: "7d", label: "7d" },
    { value: "90d", label: "90d", disabledReason: "Pro keeps 90 days of history" },
  ]}
/>`;

export default function SegmentedControlSpecimen() {
  const [range, setRange] = useState("7d");
  const [status, setStatus] = useState("all");
  const [layout, setLayout] = useState("list");
  const [history, setHistory] = useState("7d");
  return (
    <>
      <Playground
        controls={{ size: ["default", "sm"] }}
        code={(props) => `import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";

<SegmentedControl${props}
  aria-label="Time range"
  value={range}
  onValueChange={setRange}
  options={[
    { value: "24h", label: "24h" },
    { value: "7d", label: "7d" },
    { value: "30d", label: "30d" },
  ]}
/>`}
      >
        {(props) => (
          <SegmentedControl {...props} aria-label="Time range" value={range} onValueChange={setRange} options={RANGE_OPTIONS} />
        )}
      </Playground>
      <SpecimenSection title="With counts" note="Set fit when labels differ a lot in length, so each option is only as wide as its own." code={COUNT_CODE}>
        <SegmentedControl fit aria-label="Status" value={status} onValueChange={setStatus} options={COUNTS} />
      </SpecimenSection>
      <SpecimenSection title="Icon options" note="Hidden text names each icon for screen readers." code={ICON_CODE}>
        <SegmentedControl aria-label="Layout" value={layout} onValueChange={setLayout} options={LAYOUTS} />
      </SpecimenSection>
      <SpecimenSection title="Locked option" note="Point at 90d to read why it is off." code={LOCKED_CODE}>
        <SegmentedControl aria-label="History range" value={history} onValueChange={setHistory} options={HISTORY} />
      </SpecimenSection>
    </>
  );
}
