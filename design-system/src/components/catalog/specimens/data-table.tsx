"use client";

import { ScrollText } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { DataTable, DataTableFrame, useAppTable } from "@tallwatch/ui/primitives/data-table";
import { DataTableViewOptions } from "@tallwatch/ui/primitives/data-table-view-options";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { Toolbar, ToolbarActions } from "@tallwatch/ui/primitives/toolbar";
import { useMemo, useState } from "react";
import { TableSkeletonRows } from "@tallwatch/ui/primitives/table";
import { SpecimenSection } from "../specimen-layout";
import { DataTableLayoutSections } from "./data-table-layout";
import {
  FIXTURE_COLUMNS,
  FIXTURE_LABELS,
  FIXTURE_ROWS,
  type FixtureMonitor,
  fixtureColumns,
} from "./data-table-fixture";
import { TREE_CODE, TreeTable } from "./data-table-tree";

const PAGE_SIZE = 5;
const NO_ROWS: FixtureMonitor[] = [];
const SKELETON = [
  { node: <div className="size-4"><Skeleton /></div> },
  { node: <div className="h-4 w-48"><Skeleton /></div> },
  { node: <div className="h-4 w-20"><Skeleton /></div> },
  { node: <div className="ms-auto h-4 w-16"><Skeleton /></div> },
  { node: <div className="ms-auto h-4 w-12"><Skeleton /></div> },
  { node: <div className="ms-auto h-4 w-14"><Skeleton /></div> },
];

const TABLE_CODE = `import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { DataTable, DataTableFrame } from "@tallwatch/ui/primitives/data-table";
import { DataTableViewOptions } from "@tallwatch/ui/primitives/data-table-view-options";
import { Toolbar, ToolbarActions } from "@tallwatch/ui/primitives/toolbar";

<DataTableFrame
  toolbar={
    <Toolbar label="Filter monitors">
      <ToolbarActions>
        <DataTableViewOptions table={table} labels={COLUMN_LABELS} />
      </ToolbarActions>
    </Toolbar>
  }
  footer={<CursorPagination page={page} count={rows.length} pageSize={PAGE_SIZE} total={total} noun="monitors" hasPrev={page > 1} hasNext={hasNext} isFetching={false} onPrev={prev} onNext={next} />}
>
  <DataTable
    table={table}
    rows={rows}
    columns={COLUMNS}
    isRowActive={(row) => row.id === selectedId}
    onRowClick={(row) => onSelect(row.id)}
  />
</DataTableFrame>`;

const LOADING_CODE = `<DataTableFrame>
  <DataTable table={table} columns={COLUMNS} rowsAfter={<TableSkeletonRows rows={3} cells={SKELETON} />} />
</DataTableFrame>`;

const EMPTY_CODE = `<DataTableFrame>
  <Empty>
    <EmptyHeader>
      <EmptyMedia><Icon icon={ScrollText} /></EmptyMedia>
      <EmptyTitle>No matching activity</EmptyTitle>
      <EmptyDescription>Try another person or clear the filter.</EmptyDescription>
    </EmptyHeader>
  </Empty>
</DataTableFrame>`;

export default function DataTableSpecimen() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);
  const columns = useMemo(() => {
    const toggle = (id?: string) =>
      setSelected((prev) => {
        if (!id) return prev.size === FIXTURE_ROWS.length ? new Set() : new Set(FIXTURE_ROWS.map((r) => r.id));
        const next = new Set(prev);
        if (!next.delete(id)) next.add(id);
        return next;
      });
    return fixtureColumns(selected, toggle);
  }, [selected]);
  const table = useAppTable({ data: FIXTURE_ROWS, columns });
  const all = table.getRowModel().rows;
  const rows = all.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const empty = useAppTable({ data: NO_ROWS, columns });

  return (
    <>
      <SpecimenSection title="Sort, select and page" note="Sort by a column, hide one, or click rows to select them." align="stretch" code={TABLE_CODE}>
        <DataTableFrame
          toolbar={
            <Toolbar label="Filter monitors">
              <span className="text-sm text-muted-foreground">
                {selected.size > 0 ? `${selected.size} selected` : "Click a row or tick a box to select"}
              </span>
              <ToolbarActions>
                <DataTableViewOptions table={table} labels={FIXTURE_LABELS} />
              </ToolbarActions>
            </Toolbar>
          }
          footer={
            <CursorPagination
              page={page + 1}
              count={rows.length}
              pageSize={PAGE_SIZE}
              total={all.length}
              noun="monitors"
              hasPrev={page > 0}
              hasNext={(page + 1) * PAGE_SIZE < all.length}
              isFetching={false}
              onPrev={() => setPage((p) => p - 1)}
              onNext={() => setPage((p) => p + 1)}
            />
          }
        >
          <DataTable
            table={table}
            rows={rows}
            columns={FIXTURE_COLUMNS}
            isRowActive={(row) => selected.has(row.original.id)}
            onRowClick={(row) =>
              setSelected((prev) => {
                const next = new Set(prev);
                if (!next.delete(row.original.id)) next.add(row.original.id);
                return next;
              })
            }
          />
        </DataTableFrame>
      </SpecimenSection>
      <SpecimenSection title="Tree rows" note="A parent row opens to show its children, with lines that show what belongs to it." align="stretch" code={TREE_CODE}>
        <TreeTable />
      </SpecimenSection>
      <SpecimenSection title="Loading" note="The real header stays, and the placeholder rows are as tall as real ones." align="stretch" code={LOADING_CODE}>
        <DataTableFrame>
          <DataTable table={empty} columns={FIXTURE_COLUMNS} rowsAfter={<TableSkeletonRows rows={3} cells={SKELETON} />} />
        </DataTableFrame>
      </SpecimenSection>
      <SpecimenSection title="Nothing matches" note="The message takes the place of the table, inside the same frame." align="stretch" code={EMPTY_CODE}>
        <DataTableFrame>
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <Icon icon={ScrollText} />
              </EmptyMedia>
              <EmptyTitle>No matching activity</EmptyTitle>
              <EmptyDescription>Try another person or clear the filter.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </DataTableFrame>
      </SpecimenSection>
      <DataTableLayoutSections />
    </>
  );
}
