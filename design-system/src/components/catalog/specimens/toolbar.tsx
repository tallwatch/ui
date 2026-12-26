"use client";

import { Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import {
  Toolbar,
  ToolbarActions,
  ToolbarSearch,
} from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const STATES = [
  { value: "all", label: "All" },
  { value: "down", label: "Down" },
  { value: "paused", label: "Paused" },
] as const;

const FULL_CODE = `import { Toolbar, ToolbarActions, ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";

<Toolbar label="Filter monitors">
  <ToolbarSearch value={search} onValueChange={setSearch} label="Search monitors" placeholder="Search name or URL" />
  <SegmentedControl aria-label="Monitor state" value={state} onValueChange={setState} options={STATES} />
  <ToolbarActions>
    <Button size="sm">New monitor</Button>
  </ToolbarActions>
</Toolbar>`;

const SHORTCUT_CODE = `<Toolbar label="Filter subscribers">
  <ToolbarSearch value={query} onValueChange={setQuery} label="Search subscribers" placeholder="Search email" shortcut={<Kbd>/</Kbd>} />
</Toolbar>`;

const FILTERS_CODE = `<Toolbar label="Filter alerts">
  <ToolbarSearch value={search} onValueChange={setSearch} label="Search alerts" />
  {filters.map((f) => <Button key={f} variant="dashed" size="sm">{f}</Button>)}
  <ToolbarActions><Button variant="outline" size="sm">Export</Button></ToolbarActions>
</Toolbar>`;

export default function ToolbarSpecimen() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [state, setState] = useState("all");
  return (
    <>
    <SpecimenSection title="Search, filters, actions"
      note="On a phone, the search gets a row of its own."
      align="stretch"
      code={FULL_CODE}
    >
      <Toolbar label="Filter monitors">
        <ToolbarSearch
          value={search}
          onValueChange={setSearch}
          label="Search monitors"
          placeholder="Search name or URL"
        />
        <SegmentedControl
          aria-label="Monitor state"
          value={state}
          onValueChange={setState}
          options={STATES}
        />
        <ToolbarActions>
          <Button size="sm">
            <Icon icon={Plus} data-icon="inline-start" aria-hidden />
            New monitor
          </Button>
        </ToolbarActions>
      </Toolbar>
    </SpecimenSection>
    <SpecimenSection title="With a shortcut" note="The key hint goes away once someone types, and never shows on phones." align="stretch" code={SHORTCUT_CODE}>
      <Toolbar label="Filter subscribers">
        <ToolbarSearch value={query} onValueChange={setQuery} label="Search subscribers" placeholder="Search email" shortcut={<Kbd>/</Kbd>} />
      </Toolbar>
    </SpecimenSection>
    <SpecimenSection title="Filters that wrap" note="Extra filters move to a second line." align="stretch" code={FILTERS_CODE}>
      <Toolbar label="Filter alerts">
        <ToolbarSearch value="storefront" onValueChange={() => {}} label="Search alerts" />
        {["Status", "Event", "Channel", "Monitor", "Last 7 days"].map((name) => (
          <Button key={name} variant="dashed" size="sm">
            <Icon icon={Plus} data-icon="inline-start" aria-hidden />
            {name}
          </Button>
        ))}
        <ToolbarActions><Button variant="outline" size="sm">Export</Button></ToolbarActions>
      </Toolbar>
    </SpecimenSection>
    </>
  );
}
