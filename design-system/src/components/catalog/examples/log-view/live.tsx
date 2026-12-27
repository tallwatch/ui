"use client";

import { Pause, Play } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { LogCell, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import {
  LogMarker,
  LogSkeleton,
  LogTime,
} from "@tallwatch/ui/primitives/log-view-parts";
import { Fragment, useEffect, useState } from "react";

const PATHS = ["/", "/p/linen-apron", "/cart", "/search?q=oak+stool"];
const START = Date.parse("2026-12-09T14:02:31.418Z");

const request = (id: number) => ({
  id,
  at: new Date(START + id * 2_617).toISOString(),
  message: `GET ${PATHS[id % 4]} 200 in ${70 + ((id * 13) % 40)}ms`,
});

export default function LiveRequests() {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState(() => [3, 2, 1].map(request));
  const [shownUpTo, setShownUpTo] = useState(3);
  const [liveFrom, setLiveFrom] = useState<number | null>(null);
  const [atTop, setAtTop] = useState(true);
  const newest = lines[0].id;
  const waiting = newest - shownUpTo;

  // Load in the browser: the server does not know the reader's time zone.
  useEffect(() => setReady(true), []);

  // Your log stream calls this. Here the button does.
  const receive = () => {
    setLines([request(newest + 1), ...lines]);
    if (liveFrom !== null && atTop) setShownUpTo(newest + 1);
  };
  const toggleLive = () => {
    if (liveFrom === null) setShownUpTo(newest);
    setLiveFrom(liveFrom === null ? newest : null);
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={receive}>
          Write a line
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={liveFrom !== null}
          onClick={toggleLive}
        >
          <Icon
            icon={liveFrom === null ? Play : Pause}
            data-icon="inline-start"
          />
          Live
        </Button>
      </div>
      <LogView
        label="Storefront requests"
        state={ready ? undefined : <LogSkeleton rows={3} />}
        waiting={waiting}
        waitingLabel={(n) => `${n} new ${n === 1 ? "line" : "lines"}`}
        onShowWaiting={() => setShownUpTo(newest)}
        onTopChange={setAtTop}
      >
        {lines
          .filter((line) => line.id <= shownUpTo)
          .map((line) => (
            <Fragment key={line.id}>
              {line.id === liveFrom ? (
                <LogMarker badge="Live">New lines appear above</LogMarker>
              ) : null}
              <LogRow fresh={line.id > 3}>
                <LogTime iso={line.at} />
                <LogCell width={10} muted>
                  shop-web
                </LogCell>
                <LogCell>{line.message}</LogCell>
              </LogRow>
            </Fragment>
          ))}
      </LogView>
      <span role="status" className="sr-only">
        {waiting > 0 ? `${waiting} new waiting` : ""}
      </span>
    </div>
  );
}
