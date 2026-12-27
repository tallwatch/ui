"use client";

import { Badge } from "@tallwatch/ui/primitives/badge";
import { DataTableFrame } from "@tallwatch/ui/primitives/data-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import { TableTreeCell } from "@tallwatch/ui/primitives/table-tree";
import { useState } from "react";

const CONTAINERS = [
  { name: "web", memory: "412 MB" },
  { name: "worker", memory: "268 MB" },
  { name: "redis", memory: "61 MB" },
];

export default function ServiceTree() {
  const [open, setOpen] = useState(true);

  return (
    <DataTableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead width="fill">Service</TableHead>
            <TableHead>Status</TableHead>
            <TableHead align="end">Memory</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableTreeCell expanded={open} onExpandedChange={setOpen}>
              shop
            </TableTreeCell>
            <TableCell>
              <Badge variant="up">All running</Badge>
            </TableCell>
            <TableCell align="end">741 MB</TableCell>
          </TableRow>
          {open &&
            CONTAINERS.map(({ name, memory }, index) => (
              <TableRow key={name}>
                <TableTreeCell
                  branch={index === CONTAINERS.length - 1 ? "last" : "middle"}
                >
                  {name}
                </TableTreeCell>
                <TableCell>
                  <Badge variant="up">Running</Badge>
                </TableCell>
                <TableCell align="end">{memory}</TableCell>
              </TableRow>
            ))}
          <TableRow>
            <TableTreeCell>nginx</TableTreeCell>
            <TableCell>
              <Badge variant="up">Running</Badge>
            </TableCell>
            <TableCell align="end">18 MB</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DataTableFrame>
  );
}
