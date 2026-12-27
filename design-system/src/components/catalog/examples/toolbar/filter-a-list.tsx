"use client";

import { X } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import {
  Toolbar,
  ToolbarActions,
  ToolbarSearch,
} from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";

const STATES = [
  { value: "All", label: "All" },
  { value: "Up", label: "Up" },
  { value: "Down", label: "Down" },
];
const START = [
  { name: "Storefront", state: "Up" },
  { name: "Checkout API", state: "Down" },
  { name: "Product search", state: "Up" },
];

export default function FilterMonitors() {
  const [monitors, setMonitors] = useState(START);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("All");
  const shown = monitors.filter(
    (monitor) =>
      monitor.name.toLowerCase().includes(search.toLowerCase()) &&
      (state === "All" || monitor.state === state),
  );
  const clear = () => {
    setSearch("");
    setState("All");
  };
  const add = () => {
    const name = `Monitor ${monitors.length + 1}`;
    setMonitors([...monitors, { name, state: "Up" }]);
  };

  return (
    <div className="flex flex-col gap-4">
      <Toolbar label="Filter monitors">
        <ToolbarSearch
          value={search}
          onValueChange={setSearch}
          label="Search monitors"
          placeholder="Search by name"
        />
        <SegmentedControl
          size="sm"
          aria-label="State"
          value={state}
          onValueChange={setState}
          options={STATES}
        />
        {search || state !== "All" ? (
          <Button variant="ghost" size="sm" onClick={clear}>
            <Icon icon={X} data-icon="inline-start" />
            Clear
          </Button>
        ) : null}
        <ToolbarActions>
          <Button size="sm" onClick={add}>
            Add
          </Button>
        </ToolbarActions>
      </Toolbar>
      <p role="status" className="text-sm text-muted-foreground">
        {shown.map(({ name }) => name).join(", ") || "No monitors match."}
      </p>
    </div>
  );
}
