"use client";

import {
  LogCell,
  type LogLevel,
  LogRow,
  LogView,
} from "@tallwatch/ui/primitives/log-view";
import { LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@tallwatch/ui/primitives/sheet";
import { useEffect, useState } from "react";

type Line = {
  id: string;
  at: string;
  level: LogLevel;
  source: string;
  message: string;
};

const LEVELS = { info: "Info", warning: "Warning", error: "Error" };

const LINES: Line[] = [
  {
    id: "l4",
    at: "2026-12-09T14:02:31.418Z",
    level: "error",
    source: "shop-web",
    message: "Error: connect ECONNREFUSED 10.0.8.14:8443 (inventory)",
  },
  {
    id: "l3",
    at: "2026-12-09T14:02:27.211Z",
    level: "warning",
    source: "shop-web",
    message: "Slow request: GET /search?q=apron took 1874ms",
  },
  {
    id: "l2",
    at: "2026-12-09T14:01:29.478Z",
    level: "warning",
    source: "postgresql",
    message:
      "checkpoints are occurring too frequently (24 seconds apart), " +
      "consider increasing max_wal_size",
  },
  {
    id: "l1",
    at: "2026-12-09T14:00:26.100Z",
    level: "info",
    source: "cron",
    message: "(root) CMD (run-parts /etc/cron.hourly)",
  },
];

export default function ServerLogs() {
  const [lines, setLines] = useState<Line[]>();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = lines?.find((line) => line.id === openId);

  // Load in the browser: the server does not know the reader's time zone.
  useEffect(() => setLines(LINES), []);

  return (
    <>
      <LogView
        label="Server logs"
        state={lines ? undefined : <LogSkeleton rows={4} />}
      >
        {lines?.map((line) => (
          <LogRow
            key={line.id}
            level={line.level}
            active={line.id === openId}
            onOpen={() => setOpenId(line.id)}
          >
            <LogTime iso={line.at} />
            <LogCell width={8}>{LEVELS[line.level]}</LogCell>
            <LogCell width={12} muted>
              {line.source}
            </LogCell>
            <LogCell>{line.message}</LogCell>
          </LogRow>
        ))}
      </LogView>
      <Sheet
        open={open !== undefined}
        onOpenChange={(next) => next || setOpenId(null)}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Log line from {open?.source}</SheetTitle>
            <SheetDescription>{open?.at}</SheetDescription>
          </SheetHeader>
          <p className="px-4 font-mono text-xs wrap-anywhere">
            {open?.message}
          </p>
        </SheetContent>
      </Sheet>
    </>
  );
}
