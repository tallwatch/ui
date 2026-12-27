"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { Toolbar, ToolbarActions, ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";
import { MONITORS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  filter: [true, false],
  actions: [true, false],
} as const;

type Values = { filter: boolean; actions: boolean };

const STATES = ["All", "Up", "Down"].map((value) => ({ value, label: value }));

const code = (_: string, { filter, actions }: Values) => `import { useState } from "react";
${actions ? 'import { Button } from "@tallwatch/ui/primitives/button";\n' : ""}${
  filter ? 'import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";\n' : ""
}import {
  Toolbar,${actions ? "\n  ToolbarActions," : ""}
  ToolbarSearch,
} from "@tallwatch/ui/primitives/toolbar";

const [search, setSearch] = useState("");
${
  filter
    ? `const [state, setState] = useState("All");
const states = ["All", "Up", "Down"].map((value) => ({
  value,
  label: value,
}));
`
    : ""
}
<Toolbar${filter ? ' label="Filter monitors"' : ""}>
  <ToolbarSearch
    label="Search monitors"
    placeholder="Search by name"
    value={search}
    onValueChange={setSearch}
  />${
    filter
      ? `
  <SegmentedControl
    size="sm"
    aria-label="State"
    value={state}
    onValueChange={setState}
    options={states}
  />`
      : ""
  }${
    actions
      ? `
  <ToolbarActions>
    <Button size="sm" onClick={addMonitor}>Add</Button>
  </ToolbarActions>`
      : ""
  }
</Toolbar>`;

function MonitorToolbar({ filter, actions }: Values) {
  const [monitors, setMonitors] = useState<string[]>(MONITORS.slice(0, 3));
  const [search, setSearch] = useState("");
  const [state, setState] = useState("All");
  const shown = monitors.filter(
    (name) =>
      name.toLowerCase().includes(search.toLowerCase()) &&
      (!filter || state === "All" || (name === "Checkout API") === (state === "Down")),
  );
  return (
    <div className="flex w-full flex-col gap-4">
      <Toolbar label={filter ? "Filter monitors" : undefined}>
        <ToolbarSearch label="Search monitors" placeholder="Search by name" value={search} onValueChange={setSearch} />
        {filter ? (
          <SegmentedControl size="sm" aria-label="State" value={state} onValueChange={setState} options={STATES} />
        ) : null}
        {actions ? (
          <ToolbarActions>
            <Button size="sm" onClick={() => setMonitors([...monitors, `Monitor ${monitors.length + 1}`])}>
              Add
            </Button>
          </ToolbarActions>
        ) : null}
      </Toolbar>
      <p role="status" className="text-sm text-muted-foreground">
        {shown.join(", ") || "No monitors match."}
      </p>
    </div>
  );
}

export default function ToolbarPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(values) => <MonitorToolbar {...values} />}
    </Playground>
  );
}
