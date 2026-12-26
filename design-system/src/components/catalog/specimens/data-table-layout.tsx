import { Badge } from "@tallwatch/ui/primitives/badge";
import {
  createAppColumnHelper,
  DataTable,
  DataTableFooter,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import { SortHeader } from "@tallwatch/ui/primitives/data-table-sort-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@tallwatch/ui/primitives/table";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME } from "./fixtures";

type Event = { id: string; day: string; time: string; event: string; region: string };

const EVENTS: Event[] = [
  { id: "1", day: "Today", time: "14:13", event: "Resolved", region: "All regions" },
  { id: "2", day: "Today", time: "14:02", event: "Incident opened", region: "Frankfurt, Ashburn, Hillsboro, Singapore" },
  { id: "3", day: "Yesterday", time: "09:12", event: "Monitor paused", region: "All regions" },
];

const helper = createAppColumnHelper<Event>();
const COLUMNS = helper.columns([
  helper.accessor("time", { header: ({ column }) => <SortHeader column={column} label="Time" /> }),
  helper.accessor("event", { enableSorting: false, header: ({ column }) => <SortHeader column={column} label="Event" /> }),
  helper.accessor("region", { enableSorting: false, header: "Regions" }),
]);

const GROUP_CODE = `<DataTableFrame footer={<DataTableFooter>3 events in the last 2 days</DataTableFooter>}>
  <DataTable
    table={table}
    deferRows
    rowBefore={(row) => (startsDay(row) ? row.original.day : null)}
  />
</DataTableFrame>`;

const COLUMN_CODE = `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@tallwatch/ui/primitives/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead width="fill">Monitor</TableHead>
      <TableHead width="md">URL</TableHead>
      <TableHead align="center">State</TableHead>
      <TableHead align="end">Avg response</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow interactive onClick={open}>
      <TableCell weight="medium" wrap="normal">{monitor.name}</TableCell>
      <TableCell tone="muted" wrap="anywhere">{monitor.url}</TableCell>
      <TableCell align="center"><Badge variant="up">Up</Badge></TableCell>
      <TableCell align="end">152 ms</TableCell>
    </TableRow>
    <TableRow data-selected>...</TableRow>
  </TableBody>
</Table>`;

const WIDE_CODE = `<Table>{/* as many columns as the data needs */}</Table>`;

const WIDE = ["Monitor", "DNS", "Connect", "TLS", "TTFB", "Transfer", "Total", "Status code", "Region", "Checked at"];
const WIDE_ROW = ["Storefront", "11 ms", "29 ms", "36 ms", "92 ms", "12 ms", "180 ms", "200", "Frankfurt", "Dec 12, 2026 at 14:31:08"];

export function DataTableLayoutSections() {
  const table = useAppTable({ data: EVENTS, columns: COLUMNS });
  const rows = table.getRowModel().rows;
  const startsDay = (row: (typeof rows)[number]) =>
    rows[rows.findIndex((r) => r.id === row.id) - 1]?.original.day !== row.original.day;
  return (
    <>
      <SpecimenSection
        title="Grouped rows and a footer"
        note="A heading row starts each day. Only the time can be sorted."
        align="stretch"
        code={GROUP_CODE}
      >
        <DataTableFrame footer={<DataTableFooter>3 events in the last 2 days</DataTableFooter>}>
          <DataTable
            table={table}
            deferRows
            columns={{ region: { tone: "muted" } }}
            rowBefore={(row) =>
              startsDay(row) ? <span className="font-medium">{row.original.day}</span> : null
            }
          />
        </DataTableFrame>
      </SpecimenSection>
      <SpecimenSection
        title="Plain table"
        note="For a table without sorting, use the table parts. The second row is selected, and long links break to fit."
        align="stretch"
        code={COLUMN_CODE}
      >
        <DataTableFrame>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead width="fill">Monitor</TableHead>
                <TableHead width="md">URL</TableHead>
                <TableHead align="center">State</TableHead>
                <TableHead align="end">Avg response</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow interactive>
                <TableCell weight="medium" wrap="normal">{LONG_NAME}</TableCell>
                <TableCell tone="muted" wrap="anywhere">https://api.harborpine.example/checkout/health</TableCell>
                <TableCell align="center"><Badge variant="up">Up</Badge></TableCell>
                <TableCell align="end">152 ms</TableCell>
              </TableRow>
              <TableRow interactive data-selected>
                <TableCell weight="medium" wrap="normal">Returns portal</TableCell>
                <TableCell tone="muted" wrap="anywhere">
                  <span className="block max-w-40">https://returns.harborpine.example/start?order=HP-20418</span>
                </TableCell>
                <TableCell align="center"><Badge variant="down">Down</Badge></TableCell>
                <TableCell align="end">1,906 ms</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </DataTableFrame>
      </SpecimenSection>
      <SpecimenSection title="More columns than fit" note="The table scrolls sideways inside its frame, and the page stays still." align="stretch" code={WIDE_CODE}>
        <DataTableFrame>
          <Table>
            <TableHeader>
              <TableRow>{WIDE.map((name) => <TableHead key={name}>{name}</TableHead>)}</TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>{WIDE_ROW.map((value, i) => <TableCell key={WIDE[i]}>{value}</TableCell>)}</TableRow>
            </TableBody>
          </Table>
        </DataTableFrame>
      </SpecimenSection>
    </>
  );
}
