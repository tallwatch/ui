"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Settings } from "@tallwatch/ui/icons";
import type { RowData } from "@tanstack/react-table";
import type { DataTableApi } from "@tallwatch/ui/primitives/data-table";

export function DataTableViewOptions<T extends RowData>({
  table,
  labels,
}: {
  table: DataTableApi<T>;
  labels?: Record<string, string>;
}) {
  const columns = table.getAllColumns().filter((c) => c.getCanHide());
  if (columns.length === 0) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="sm">
            <Icon icon={Settings} size="md" aria-hidden />
            Columns
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Visible columns</DropdownMenuLabel>
          {columns.map((column) => (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={column.getIsVisible()}
              onCheckedChange={(checked) => column.toggleVisibility(!!checked)}
            >
              {labels?.[column.id] ?? column.id}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
