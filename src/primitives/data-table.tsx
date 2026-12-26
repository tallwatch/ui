"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type ColumnStyle,
} from "@tallwatch/ui/primitives/table";
import {
  columnVisibilityFeature,
  createSortedRowModel,
  createTableHook,
  FlexRender,
  type Row,
  type RowData,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  type Table as TableApi,
  tableFeatures,
} from "@tanstack/react-table";
import { Fragment, type ReactNode } from "react";
import { cn } from "@tallwatch/ui/lib/cn";

const dataTableFeatures = tableFeatures({
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
  },
});

export type DataTableFeatures = typeof dataTableFeatures;

export const { createAppColumnHelper, useAppTable } =
  createTableHook({
    features: dataTableFeatures,
    getRowId: (row: { id: string }) => row.id,
  });

export type { RowData };

export type DataTableApi<T extends RowData> = TableApi<DataTableFeatures, T>;
export type DataTableRow<T extends RowData> = Row<DataTableFeatures, T>;

const SORT_LABEL = { asc: "ascending", desc: "descending" } as const;

export type DataTableColumnProps = ColumnStyle;

export function columnHeadProps(props: DataTableColumnProps | undefined) {
  const { wrap: _wrap, ...head } = props ?? {};
  return head;
}

export function DataTable<T extends RowData>({
  table,
  onRowClick,
  isRowActive,
  columns,
  deferRows,
  rowBefore,
  rowsAfter,
  rows,
}: {
  table: DataTableApi<T>;
  onRowClick?: (row: DataTableRow<T>) => void;
  isRowActive?: (row: DataTableRow<T>) => boolean;
  columns?: Record<string, DataTableColumnProps>;
  deferRows?: boolean;
  rowBefore?: (row: DataTableRow<T>) => ReactNode;
  rowsAfter?: ReactNode;
  rows?: Array<DataTableRow<T>>;
}) {
  const span = table.getVisibleLeafColumns().length;
  const bodyRows = rows ?? table.getRowModel().rows;
  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((group) => (
          <TableRow key={group.id}>
            {group.headers.map((header) => {
              const sorted = header.column.getIsSorted();
              return (
                <TableHead
                  key={header.id}
                  aria-sort={sorted ? SORT_LABEL[sorted] : undefined}
                  {...columnHeadProps(columns?.[header.column.id])}
                >
                  {header.isPlaceholder ? null : <FlexRender header={header} />}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {bodyRows.map((row) => {
          const marker = rowBefore?.(row);
          return (
            <Fragment key={row.id}>
              {marker ? (
                <TableRow>
                  <TableCell colSpan={span}>{marker}</TableCell>
                </TableRow>
              ) : null}
              <TableRow
                data-selected={isRowActive?.(row) || undefined}
                interactive={Boolean(onRowClick)}
                defer={deferRows}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    {...columns?.[cell.column.id]}
                  >
                    <FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            </Fragment>
          );
        })}
        {rowsAfter}
      </TableBody>
    </Table>
  );
}

const FRAME = cn(
  "overflow-hidden rounded-xl border border-border bg-muted shadow-sm",
  "[&>:not([data-slot=table-container]):not([data-slot=selection-bar])]:bg-card",
  "[&_table]:border-separate [&_table]:border-spacing-0 [&_thead]:bg-transparent [&_th]:h-9",
  "[&_td]:border-b [&_td]:border-border [&_td]:bg-card [&_tbody_tr:last-child>td]:border-b-0",
  "[&_th:not(:first-child)]:border-s [&_th]:border-border [&_td:not(:first-child)]:border-s",
  "[&_tbody_tr:first-child>td]:border-t [&_tbody_tr:first-child>td]:border-t-border",
  "[&_tbody_tr:first-child>td:first-child]:rounded-tl-xl [&_tbody_tr:first-child>td:last-child]:rounded-tr-xl",
  "[&_tr:hover>td]:bg-muted/50 [&_tr:has([aria-expanded=true])>td]:bg-muted/50 [&_tbody_tr[data-selected]>td]:bg-muted",
);

export function DataTableFrame({
  toolbar,
  children,
  footer,
}: {
  toolbar?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      {toolbar}
      <div data-slot="data-table" className={FRAME}>
        {children}
      </div>
      {footer}
    </div>
  );
}

export function DataTableFooter({ children }: { children: ReactNode }) {
  return (
    <div
      data-slot="data-table-footer"
      className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
    >
      {children}
    </div>
  );
}
