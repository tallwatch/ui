"use client";

import {
  createAppColumnHelper,
  DataTable,
  type DataTableColumnProps,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import { keysOf, MONITORS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  align: keysOf<NonNullable<DataTableColumnProps["align"]>>({ start: true, center: true, end: true }),
  tone: keysOf<NonNullable<DataTableColumnProps["tone"]>>({ default: true, muted: true }),
  width: keysOf<NonNullable<DataTableColumnProps["width"]>>({ auto: true, shrink: true, xs: true, md: true, fill: true }),
} as const;

const ROWS = MONITORS.slice(0, 3).map((name, i) => ({ id: name, name, checked: ["12 s ago", "8 s ago", "34 s ago"][i] }));

const helper = createAppColumnHelper<(typeof ROWS)[number]>();
const COLUMNS = helper.columns([
  helper.accessor("name", { header: "Monitor" }),
  helper.accessor("checked", { header: "Last check" }),
]);

const code = (_: string, column: DataTableColumnProps) => {
  const style = Object.entries(column)
    .filter(([, value]) => !["start", "default", "auto"].includes(value))
    .map(([name, value]) => `${name}: "${value}"`)
    .join(", ");
  return `import { DataTable, DataTableFrame, useAppTable } from "@tallwatch/ui/primitives/data-table";

const table = useAppTable({ data: monitors, columns });

<DataTableFrame>
  <DataTable table={table}${style ? ` columns={{ checked: { ${style} } }}` : ""} />
</DataTableFrame>`;
};

export default function DataTablePlayground() {
  const table = useAppTable({ data: ROWS, columns: COLUMNS });
  return (
    <Playground controls={CONTROLS} code={code}>
      {(checked) => (
        <div className="w-full">
          <DataTableFrame>
            <DataTable table={table} columns={{ checked }} />
          </DataTableFrame>
        </div>
      )}
    </Playground>
  );
}
