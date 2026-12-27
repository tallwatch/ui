"use client";

import { Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Toolbar, ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";

const FILTERS = [
  { name: "Status", options: ["Sent", "Failed"] },
  { name: "Event", options: ["Down", "Back up"] },
  { name: "Channel", options: ["Email", "Slack"] },
  { name: "Monitor", options: ["Storefront", "Checkout API"] },
  { name: "Sent to", options: ["Alex Morgan", "Priya Nair"] },
];

function Filter({ name, options }: { name: string; options: string[] }) {
  const [value, setValue] = useState("Any");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="dashed" size="sm" />}>
        <Icon icon={Plus} data-icon="inline-start" />
        {name}
        {value === "Any" ? null : <Badge variant="secondary">{value}</Badge>}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
          {["Any", ...options].map((option) => (
            <DropdownMenuRadioItem key={option} value={option}>
              {option}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function FilterAlerts() {
  const [search, setSearch] = useState("");

  return (
    <Toolbar label="Filter alerts">
      <ToolbarSearch
        value={search}
        onValueChange={setSearch}
        label="Search alerts"
        placeholder="Search alerts"
      />
      {FILTERS.map((filter) => (
        <Filter key={filter.name} {...filter} />
      ))}
    </Toolbar>
  );
}
