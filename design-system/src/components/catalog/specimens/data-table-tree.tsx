"use client";

import { Badge } from "@tallwatch/ui/primitives/badge";
import { DataTableFrame } from "@tallwatch/ui/primitives/data-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@tallwatch/ui/primitives/table";
import { TableTreeCell } from "@tallwatch/ui/primitives/table-tree";
import { useState } from "react";

const KIDS = ["web", "worker", "redis"];

export const TREE_CODE = `import { TableTreeCell } from "@tallwatch/ui/primitives/table-tree";

<TableRow>
  <TableTreeCell expanded={open} onExpandedChange={setOpen}>shop</TableTreeCell>
</TableRow>
{open ? kids.map((k, i) => (
  <TableRow key={k}>
    <TableTreeCell branch={i === kids.length - 1 ? "last" : "middle"}>{k}</TableTreeCell>
  </TableRow>
)) : null}
<TableRow>
  <TableTreeCell>nginx</TableTreeCell>
</TableRow>`;

export function TreeTable() {
  const [open, setOpen] = useState(true);
  return (
    <DataTableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Service</TableHead>
            <TableHead width="shrink">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableTreeCell expanded={open} onExpandedChange={setOpen} weight="medium">
              shop
            </TableTreeCell>
            <TableCell width="shrink">
              <Badge variant="up">All running</Badge>
            </TableCell>
          </TableRow>
          {open
            ? KIDS.map((k, i) => (
                <TableRow key={k}>
                  <TableTreeCell branch={i === KIDS.length - 1 ? "last" : "middle"}>{k}</TableTreeCell>
                  <TableCell width="shrink">
                    <Badge variant="up">Running</Badge>
                  </TableCell>
                </TableRow>
              ))
            : null}
          <TableRow>
            <TableTreeCell weight="medium">nginx</TableTreeCell>
            <TableCell width="shrink">
              <Badge variant="up">Running</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DataTableFrame>
  );
}
