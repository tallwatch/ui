"use client";

import { LayoutDashboard, LayoutList } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useState } from "react";

const iconLabel = (icon: typeof LayoutList, name: string) => (
  <>
    <Icon icon={icon} />
    <span className="sr-only">{name}</span>
  </>
);
const LAYOUTS = [
  { value: "list", label: iconLabel(LayoutList, "List") },
  { value: "grid", label: iconLabel(LayoutDashboard, "Grid") },
];

export default function LayoutPicker() {
  const [layout, setLayout] = useState("list");

  return (
    <SegmentedControl
      aria-label="Layout"
      value={layout}
      onValueChange={setLayout}
      options={LAYOUTS}
    />
  );
}
