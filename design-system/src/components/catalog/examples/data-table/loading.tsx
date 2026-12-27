"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  createAppColumnHelper,
  DataTable,
  DataTableFooter,
  DataTableFrame,
  useAppTable,
} from "@tallwatch/ui/primitives/data-table";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { TableSkeletonRows } from "@tallwatch/ui/primitives/table";
import { Toolbar, ToolbarActions } from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";

type Channel = { id: string; name: string; sent: string };

const NO_CHANNELS: Channel[] = [];
const CHANNELS: Channel[] = [
  { id: "c1", name: "Email to everyone", sent: "4 min ago" },
  { id: "c2", name: "Shop floor chat", sent: "2 h ago" },
  { id: "c3", name: "Ticket system", sent: "Yesterday" },
];

const helper = createAppColumnHelper<Channel>();

const COLUMNS = helper.columns([
  helper.accessor("name", { header: "Channel" }),
  helper.accessor("sent", { header: "Last alert" }),
]);

const PLACEHOLDERS = [
  {
    node: (
      <div className="h-4 w-36">
        <Skeleton />
      </div>
    ),
  },
  {
    node: (
      <div className="h-4 w-20">
        <Skeleton />
      </div>
    ),
  },
];

export default function LoadingChannels() {
  const [channels, setChannels] = useState<Channel[]>();
  const table = useAppTable({
    data: channels ?? NO_CHANNELS,
    columns: COLUMNS,
  });

  return (
    <DataTableFrame
      toolbar={
        <Toolbar>
          <ToolbarActions>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setChannels(channels ? undefined : CHANNELS)}
            >
              {channels ? "Load again" : "Finish loading"}
            </Button>
          </ToolbarActions>
        </Toolbar>
      }
      footer={
        <DataTableFooter>
          <span role="status">
            {channels ? `${channels.length} channels` : "Loading channels"}
          </span>
        </DataTableFooter>
      }
    >
      <DataTable
        table={table}
        columns={{ name: { width: "fill" }, sent: { tone: "muted" } }}
        rowsAfter={
          channels ? null : (
            <TableSkeletonRows rows={3} cells={PLACEHOLDERS} />
          )
        }
      />
    </DataTableFrame>
  );
}
