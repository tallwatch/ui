"use client";

import { Pause, Play } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  LogCell,
  LogRow,
  type LogLevel,
  LogView,
} from "@tallwatch/ui/primitives/log-view";
import { LogMarker, LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import { Fragment, useEffect, useState } from "react";
import { SpecimenSection } from "../specimen-layout";
import { responseMs } from "./fixtures";
import { LogViewStateSections } from "./log-view-states";

type Line = {
  id: number;
  ts: string;
  label: string;
  level: LogLevel;
  unit: string;
  message: string;
};

const BASE = Date.parse("2026-12-09T14:02:31.418Z");
const SEED: Line[] = [
  {
    id: 4,
    ts: new Date(BASE).toISOString(),
    label: "Error",
    level: "error",
    unit: "shop-web",
    message: "Error: connect ECONNREFUSED 10.0.8.14:8443 (inventory)",
  },
  {
    id: 3,
    ts: new Date(BASE - 4_207).toISOString(),
    label: "Warning",
    level: "warning",
    unit: "shop-web",
    message: "Slow request: GET /search?q=apron took 1874ms",
  },
  {
    id: 2,
    ts: new Date(BASE - 61_940).toISOString(),
    label: "Warning",
    level: "warning",
    unit: "postgresql.service",
    message:
      "LOG: checkpoints are occurring too frequently (24 seconds apart), consider increasing max_wal_size",
  },
  {
    id: 1,
    ts: new Date(BASE - 125_318).toISOString(),
    label: "Info",
    level: "info",
    unit: "cron.service",
    message: "(root) CMD (run-parts /etc/cron.hourly)",
  },
];

const PATHS = ["/", "/p/linen-apron", "/search?q=oak+stool", "/cart", "/p/wool-throw"];

const CODE = `import { LogCell, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import { LogTime } from "@tallwatch/ui/primitives/log-view-parts";

<LogView label="Server logs" waiting={waiting} onShowWaiting={showWaiting} onTopChange={setAtTop}>
  <LogRow level="error" fresh={isFresh(id)} onOpen={open}>
    <LogTime iso={ts} />
    <LogCell width={8}>Error</LogCell>
    <LogCell width={20} muted>shop-web</LogCell>
    <LogCell>Error: connect ECONNREFUSED 10.0.8.14:8443 (inventory)</LogCell>
  </LogRow>
</LogView>`;

export default function LogViewSpecimen() {
  // Times print in the reader's time zone, which the server render cannot know.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const loading = mounted ? undefined : <LogSkeleton rows={4} />;
  const [lines, setLines] = useState(SEED);
  const [shownUpTo, setShownUpTo] = useState(4);
  const [follow, setFollow] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [liveFrom, setLiveFrom] = useState<number | null>(null);
  const toggle = () => {
    setFollow(!follow);
    setLiveFrom(follow ? null : shownUpTo);
  };
  const add = () =>
    setLines((prev) => {
      const id = prev[0].id + 1;
      if (follow) setShownUpTo(id);
      const ts = new Date(Date.parse(prev[0].ts) + responseMs(2_600, id)).toISOString();
      const path = PATHS[id % PATHS.length];
      return [
        {
          id,
          ts,
          label: "Info",
          level: "info",
          unit: "shop-web",
          message: `GET ${path} 200 in ${responseMs(80, id)}ms`,
        },
        ...prev,
      ];
    });
  const shown = lines.filter((l) => l.id <= shownUpTo);
  return (
    <>
    <SpecimenSection
      title="Live and held lines"
      note="Add a line, and it waits behind the pill. Turn on Live, and the next one appears at the top."
      align="stretch"
      code={CODE}
    >
      <div className="flex w-full flex-col gap-3">
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={add}>
            Add a line
          </Button>
          <Button
            size="sm"
            variant="outline"
            aria-pressed={follow}
            onClick={toggle}
          >
            <Icon
              icon={follow ? Pause : Play}
              data-icon="inline-start"
              aria-hidden
            />
            Live
          </Button>
        </div>
        <LogView
          label="Example server logs"
          state={loading}
          waiting={lines.length - shown.length}
          waitingLabel={(n) => `${n} new ${n === 1 ? "line" : "lines"}`}
          onShowWaiting={() => setShownUpTo(lines[0].id)}
        >
          {shown.map((l) => (
            <Fragment key={l.id}>
              {l.id === liveFrom ? (
                <LogMarker badge="Live">New lines appear above</LogMarker>
              ) : null}
              <LogRow
                level={l.level}
                fresh={l.id > 4}
                active={open === l.id}
                onOpen={() => setOpen(open === l.id ? null : l.id)}
              >
                <LogTime iso={l.ts} />
                <LogCell width={8}>{l.label}</LogCell>
                <LogCell width={20} muted>
                  {l.unit}
                </LogCell>
                <LogCell>{l.message}</LogCell>
              </LogRow>
            </Fragment>
          ))}
        </LogView>
      </div>
    </SpecimenSection>
      <LogViewStateSections loading={loading} />
    </>
  );
}
