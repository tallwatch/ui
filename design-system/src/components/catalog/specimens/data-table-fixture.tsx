import { formatUptimePct } from "@tallwatch/ui/lib/uptime-track";
import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { createAppColumnHelper, type DataTableColumnProps } from "@tallwatch/ui/primitives/data-table";
import { SortHeader } from "@tallwatch/ui/primitives/data-table-sort-header";
import { LONG_NAME } from "./fixtures";

type State = "up" | "degraded" | "down" | "paused";

export type FixtureMonitor = {
  id: string;
  name: string;
  state: State;
  uptime: number;
  response: number | null;
  last_check: string;
};

// Name, state, uptime, average response (a heartbeat has none), last check.
const ROWS: [string, State, number, number | null, string][] = [
  ["Storefront", "up", 99.95, 310, "12s ago"],
  ["Checkout API", "degraded", 99.86, 1284, "8s ago"],
  ["Returns portal", "down", 97.21, 1906, "21s ago"],
  [LONG_NAME, "up", 99.97, 152, "34s ago"],
  ["Order queue worker", "up", 100, null, "3m ago"],
  ["Product search", "up", 99.91, 449, "4s ago"],
  ["Image CDN", "up", 100, 78, "17s ago"],
  ["Payments webhook", "paused", 99.4, 171, "2d ago"],
  ["Orders database", "up", 100, 38, "26s ago"],
  ["Website DNS", "up", 100, 21, "41s ago"],
  ["Mail relay", "up", 99.99, 60, "33s ago"],
  ["Size guide", "up", 99.98, 224, "15s ago"],
];

export const FIXTURE_ROWS: FixtureMonitor[] = ROWS.map(([name, state, uptime, response, last_check], i) => ({
  id: `m${i}`,
  name,
  state,
  uptime,
  response,
  last_check,
}));

export const FIXTURE_LABELS: Record<string, string> = {
  name: "Monitor",
  state: "Status",
  uptime: "Uptime 30d",
  response: "Avg response",
  last_check: "Last check",
};

export const FIXTURE_COLUMNS: Record<string, DataTableColumnProps> = {
  select: { width: "shrink" },
  uptime: { align: "end" },
  response: { align: "end" },
  last_check: { align: "end", tone: "muted" },
};

const helper = createAppColumnHelper<FixtureMonitor>();

export function fixtureColumns(selected: Set<string>, toggle: (id?: string) => void) {
  return helper.columns([
    helper.display({
      id: "select",
      enableHiding: false,
      header: () => (
        <Checkbox
          checked={selected.size === FIXTURE_ROWS.length}
          indeterminate={selected.size > 0 && selected.size < FIXTURE_ROWS.length}
          onCheckedChange={() => toggle()}
          aria-label="Select all monitors"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={selected.has(row.original.id)}
          onCheckedChange={() => toggle(row.original.id)}
          onClick={(e) => e.stopPropagation()}
          aria-label={`Select ${row.original.name}`}
        />
      ),
    }),
    helper.accessor("name", {
      enableHiding: false,
      header: ({ column }) => <SortHeader column={column} label="Monitor" />,
      cell: ({ row }) => <span className="block max-w-72 truncate">{row.original.name}</span>,
    }),
    helper.accessor("state", {
      header: ({ column }) => <SortHeader column={column} label="Status" />,
      cell: ({ row }) => <Badge variant={row.original.state}>{STATE_LABEL[row.original.state]}</Badge>,
    }),
    helper.accessor("uptime", {
      header: ({ column }) => <SortHeader column={column} label="Uptime 30d" />,
      cell: ({ row }) => (
        <>
          {formatUptimePct(row.original.uptime)}
          <span className="text-muted-foreground">%</span>
        </>
      ),
    }),
    helper.accessor("response", {
      header: ({ column }) => <SortHeader column={column} label="Avg response" />,
      cell: ({ row }) =>
        row.original.response === null ? (
          <span className="text-muted-foreground">-</span>
        ) : (
          <>
            {row.original.response.toLocaleString()}
            <span className="text-muted-foreground"> ms</span>
          </>
        ),
    }),
    helper.accessor("last_check", { header: "Last check" }),
  ]);
}
