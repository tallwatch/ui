"use client";

import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { DataTableFrame } from "@tallwatch/ui/primitives/data-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import { useState } from "react";

const PAGE_SIZE = 4;
const REGIONS = ["Frankfurt", "Ashburn", "Singapore"];
const CHECKS = Array.from({ length: 10 }, (_, i) => ({
  id: `check-${i}`,
  time: `14:${String(59 - i).padStart(2, "0")}`,
  region: REGIONS[i % 3],
  response: `${182 + ((i * 37) % 90)} ms`,
}));

export default function CheckHistory() {
  const [page, setPage] = useState(1);
  const [fetching, setFetching] = useState(false);
  const start = (page - 1) * PAGE_SIZE;
  const rows = CHECKS.slice(start, start + PAGE_SIZE);

  // Stands in for a request that takes a moment.
  const goTo = (next: number) => {
    setFetching(true);
    setTimeout(() => {
      setPage(next);
      setFetching(false);
    }, 600);
  };

  return (
    <DataTableFrame
      footer={
        <CursorPagination
          page={page}
          count={rows.length}
          pageSize={PAGE_SIZE}
          total={CHECKS.length}
          noun="checks"
          hasPrev={page > 1}
          hasNext={start + PAGE_SIZE < CHECKS.length}
          isFetching={fetching}
          onPrev={() => goTo(page - 1)}
          onNext={() => goTo(page + 1)}
        />
      }
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Time</TableHead>
            <TableHead>Region</TableHead>
            <TableHead align="end">Response</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ id, time, region, response }) => (
            <TableRow key={id}>
              <TableCell>{time}</TableCell>
              <TableCell>{region}</TableCell>
              <TableCell align="end">{response}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataTableFrame>
  );
}
