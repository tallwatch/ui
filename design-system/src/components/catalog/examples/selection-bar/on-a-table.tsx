"use client";

import { CirclePause, CirclePlay } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { DataTableFrame } from "@tallwatch/ui/primitives/data-table";
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import { useState } from "react";

const MONITORS = [
  "Storefront",
  "Checkout API",
  "Product search",
  "Image CDN",
];

export default function PauseMonitors() {
  const [selected, setSelected] = useState<string[]>([]);
  const [paused, setPaused] = useState(["Image CDN"]);

  const toggle = (name: string, checked: boolean) =>
    setSelected((names) =>
      checked ? [...names, name] : names.filter((other) => other !== name),
    );

  const pause = () => {
    setPaused((names) => [...new Set([...names, ...selected])]);
    setSelected([]);
  };
  const resume = () => {
    setPaused((names) => names.filter((name) => !selected.includes(name)));
    setSelected([]);
  };

  return (
    <DataTableFrame>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead width="shrink">
              <span className="sr-only">Select</span>
            </TableHead>
            <TableHead width="fill">Monitor</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {MONITORS.map((name) => (
            <TableRow
              key={name}
              data-selected={selected.includes(name) || undefined}
            >
              <TableCell width="shrink">
                <Checkbox
                  aria-label={`Select ${name}`}
                  checked={selected.includes(name)}
                  onCheckedChange={(checked) => toggle(name, checked)}
                />
              </TableCell>
              <TableCell weight="medium">{name}</TableCell>
              <TableCell>
                {paused.includes(name) ? (
                  <Badge variant="paused">Paused</Badge>
                ) : (
                  <Badge variant="up">Up</Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {selected.length > 0 ? (
        <SelectionBar
          label="Bulk monitor actions"
          count={selected.length}
          totalCount={MONITORS.length}
          allSelected={selected.length === MONITORS.length}
          onSelectAll={() => setSelected(MONITORS)}
          onClear={() => setSelected([])}
        >
          <Button
            variant="outline"
            size="sm"
            aria-label="Pause"
            onClick={pause}
          >
            <Icon icon={CirclePause} />
            <span className="hidden sm:inline">Pause</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            aria-label="Resume"
            onClick={resume}
          >
            <Icon icon={CirclePlay} />
            <span className="hidden sm:inline">Resume</span>
          </Button>
        </SelectionBar>
      ) : null}
    </DataTableFrame>
  );
}
