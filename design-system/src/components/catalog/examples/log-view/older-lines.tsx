"use client";

import { LogCell, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import {
  LogLoadMore,
  LogSkeleton,
  LogTime,
} from "@tallwatch/ui/primitives/log-view-parts";
import { useCallback, useEffect, useState } from "react";

const PAGE = 5;
const TOTAL = 15;
const START = Date.parse("2026-12-09T14:02:31.418Z");
const JOBS = ["Sent receipt", "Reserved stock", "Printed label"];

const ORDERS = Array.from({ length: TOTAL }, (_, i) => ({
  id: 48_213 - i,
  at: new Date(START - i * 41_377).toISOString(),
  job: JOBS[i % JOBS.length],
}));

export default function OlderLines() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Load in the browser: the server does not know the reader's time zone.
  useEffect(() => setCount(PAGE), []);

  // Keep the same function between renders, or the end is watched anew.
  const loadMore = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setCount((current) => current + PAGE);
      setLoading(false);
    }, 900);
  }, []);

  return (
    <div className="w-full">
      <LogView
        label="Order queue worker logs"
        state={count ? undefined : <LogSkeleton rows={PAGE} />}
      >
        {ORDERS.slice(0, count).map(({ id, at, job }) => (
          <LogRow key={id}>
            <LogTime iso={at} />
            <LogCell width={14} muted>
              order-worker
            </LogCell>
            <LogCell>
              {job} for order {id}
            </LogCell>
          </LogRow>
        ))}
        <LogLoadMore
          hasMore={count < TOTAL}
          loading={loading}
          onLoadMore={loadMore}
        />
      </LogView>
      <span role="status" className="sr-only">
        {loading ? "Loading older lines" : `${count} lines loaded`}
      </span>
    </div>
  );
}
