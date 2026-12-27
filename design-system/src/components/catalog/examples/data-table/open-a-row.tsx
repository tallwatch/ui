"use client";

import {
  createAppColumnHelper,
  DataTable,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@tallwatch/ui/primitives/sheet";
import { useState } from "react";

const INCIDENTS = [
  {
    id: "i3",
    time: "Today, 14:20",
    title: "Checkout API returned 503 in Frankfurt, Ashburn and Singapore",
    lasted: "4 min",
  },
  {
    id: "i2",
    time: "Today, 09:05",
    title: "Product search timed out",
    lasted: "11 min",
  },
  {
    id: "i1",
    time: "Yesterday, 22:41",
    title: "Order queue worker missed a run",
    lasted: "2 min",
  },
];

type Incident = (typeof INCIDENTS)[number];

const helper = createAppColumnHelper<Incident>();

const COLUMNS = helper.columns([
  helper.accessor("time", { header: "Started" }),
  helper.accessor("title", {
    header: "Incident",
    cell: ({ getValue }) => (
      <button type="button" className="text-left focus-visible:underline">
        {getValue()}
      </button>
    ),
  }),
  helper.accessor("lasted", { header: "Lasted" }),
]);

export default function IncidentHistory() {
  const [incident, setIncident] = useState<Incident>();
  const [open, setOpen] = useState(false);
  const table = useAppTable({ data: INCIDENTS, columns: COLUMNS });

  return (
    <>
      <DataTableFrame>
        <DataTable
          table={table}
          columns={{
            time: { width: "shrink", tone: "muted" },
            title: { width: "fill", wrap: "normal" },
            lasted: { align: "end" },
          }}
          isRowActive={(row) => open && row.id === incident?.id}
          onRowClick={(row) => {
            setIncident(row.original);
            setOpen(true);
          }}
        />
      </DataTableFrame>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{incident?.title}</SheetTitle>
            <SheetDescription>
              {incident?.time}, for {incident?.lasted}.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
}
