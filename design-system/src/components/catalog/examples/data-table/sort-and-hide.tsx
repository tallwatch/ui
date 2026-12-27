"use client";

import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import {
  createAppColumnHelper,
  DataTable,
  DataTableFooter,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import { SortHeader } from "@tallwatch/ui/primitives/data-table-sort-header";
import {
  DataTableViewOptions,
} from "@tallwatch/ui/primitives/data-table-view-options";
import { Toolbar, ToolbarActions } from "@tallwatch/ui/primitives/toolbar";

type Monitor = {
  id: string;
  name: string;
  state: "up" | "degraded" | "down";
  uptime: number;
  response?: number;
};

const MONITORS: Monitor[] = [
  { id: "m1", name: "Storefront", state: "up", uptime: 99.95, response: 310 },
  {
    id: "m2",
    name: "Checkout API",
    state: "degraded",
    uptime: 99.86,
    response: 1284,
  },
  {
    id: "m3",
    name: "Product search",
    state: "down",
    uptime: 97.21,
    response: 1906,
  },
  { id: "m4", name: "Order queue worker", state: "up", uptime: 100 },
  { id: "m5", name: "Image CDN", state: "up", uptime: 99.99, response: 78 },
];

const LABELS = {
  name: "Monitor",
  state: "Status",
  uptime: "Uptime",
  response: "Response",
};

const helper = createAppColumnHelper<Monitor>();

const COLUMNS = helper.columns([
  helper.accessor("name", {
    enableHiding: false,
    sortFn: "alphanumeric",
    header: ({ column }) => (
      <SortHeader column={column} label={LABELS.name} />
    ),
  }),
  helper.accessor("state", {
    enableSorting: false,
    header: LABELS.state,
    cell: ({ getValue }) => (
      <Badge variant={getValue()}>{STATE_LABEL[getValue()]}</Badge>
    ),
  }),
  helper.accessor("uptime", {
    header: ({ column }) => (
      <SortHeader column={column} label={LABELS.uptime} />
    ),
    cell: ({ getValue }) => `${getValue().toFixed(2)}%`,
  }),
  helper.accessor("response", {
    sortUndefined: "last",
    header: ({ column }) => (
      <SortHeader column={column} label={LABELS.response} />
    ),
    cell: ({ getValue }) => (getValue() ? `${getValue()} ms` : "None"),
  }),
]);

export default function MonitorTable() {
  const table = useAppTable({ data: MONITORS, columns: COLUMNS });

  return (
    <DataTableFrame
      toolbar={
        <Toolbar label="Table options">
          <ToolbarActions>
            <DataTableViewOptions table={table} labels={LABELS} />
          </ToolbarActions>
        </Toolbar>
      }
      footer={<DataTableFooter>{MONITORS.length} monitors</DataTableFooter>}
    >
      <DataTable
        table={table}
        columns={{
          name: { width: "fill", weight: "medium" },
          uptime: { align: "end" },
          response: { align: "end" },
        }}
      />
    </DataTableFrame>
  );
}
