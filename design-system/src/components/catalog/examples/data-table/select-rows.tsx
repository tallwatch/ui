"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  DataTableFooter,
  DataTableFrame,
} from "@tallwatch/ui/primitives/data-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import { useState } from "react";

const PEOPLE = [
  { id: "alex", name: "Alex Morgan", role: "Owner" },
  { id: "priya", name: "Priya Nair", role: "Developer" },
  { id: "jonas", name: "Jonas Weber", role: "Developer" },
];

export default function SelectableMembers() {
  const [selected, setSelected] = useState(["priya"]);
  const all = selected.length === PEOPLE.length;

  const toggle = (id: string) =>
    setSelected((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );

  return (
    <DataTableFrame
      footer={
        <DataTableFooter>
          {selected.length} of {PEOPLE.length} selected
        </DataTableFooter>
      }
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead width="shrink">
              <Checkbox
                aria-label="Select all members"
                checked={all}
                indeterminate={selected.length > 0 && !all}
                onCheckedChange={() =>
                  setSelected(all ? [] : PEOPLE.map(({ id }) => id))
                }
              />
            </TableHead>
            <TableHead width="fill">Member</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PEOPLE.map(({ id, name, role }) => (
            <TableRow
              key={id}
              data-selected={selected.includes(id) || undefined}
            >
              <TableCell width="shrink">
                <Checkbox
                  aria-label={`Select ${name}`}
                  checked={selected.includes(id)}
                  onCheckedChange={() => toggle(id)}
                />
              </TableCell>
              <TableCell weight="medium">{name}</TableCell>
              <TableCell tone="muted">{role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataTableFrame>
  );
}
