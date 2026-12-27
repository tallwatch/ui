"use client";

import { Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  createAppColumnHelper,
  DataTable,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import { Toolbar, ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";
import { useMemo, useState } from "react";

const PAGES = [
  { id: "p1", name: "Storefront", url: "harborpine.example" },
  { id: "p2", name: "Checkout API", url: "api.harborpine.example/checkout" },
  { id: "p3", name: "Image CDN", url: "img.harborpine.example" },
];

const helper = createAppColumnHelper<(typeof PAGES)[number]>();

const COLUMNS = helper.columns([
  helper.accessor("name", { header: "Monitor" }),
  helper.accessor("url", { header: "URL" }),
]);

export default function SearchableMonitors() {
  const [query, setQuery] = useState("warehouse");
  const data = useMemo(
    () =>
      PAGES.filter(({ name }) =>
        name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query],
  );
  const table = useAppTable({ data, columns: COLUMNS });

  const clear = () => {
    setQuery("");
    document.getElementById("monitor-search")?.focus();
  };

  return (
    <DataTableFrame
      toolbar={
        <Toolbar label="Filter monitors">
          <ToolbarSearch
            id="monitor-search"
            value={query}
            onValueChange={setQuery}
            label="Search monitors"
            placeholder="Search monitors"
          />
        </Toolbar>
      }
    >
      {data.length ? (
        <DataTable table={table} columns={{ url: { tone: "muted" } }} />
      ) : (
        <Empty size="sm">
          <EmptyHeader>
            <EmptyMedia>
              <Icon icon={Search} />
            </EmptyMedia>
            <EmptyTitle>No monitors match</EmptyTitle>
            <EmptyDescription>Try part of the name.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={clear}>
              Clear search
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </DataTableFrame>
  );
}
