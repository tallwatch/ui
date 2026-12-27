"use client";

import {
  LogCell,
  type LogLevel,
  LogRow,
  LogView,
} from "@tallwatch/ui/primitives/log-view";
import { LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import { useEffect, useState } from "react";

type Check = {
  at: string;
  level: LogLevel;
  region: string;
  result: string;
  ms: string;
  message: string;
};

const URL =
  "https://www.harborpine.example/api/checkout/v2/quote?currency=EUR";

const CHECKS: Check[] = [
  {
    at: "2026-12-09T14:02:31.418Z",
    level: "error",
    region: "Frankfurt",
    result: "Timeout",
    ms: "15,000",
    message: `No answer after 15 seconds, GET ${URL}`,
  },
  {
    at: "2026-12-09T14:02:30.078Z",
    level: "warning",
    region: "Sydney",
    result: "429",
    ms: "450",
    message: `Too many requests, GET ${URL}`,
  },
  {
    at: "2026-12-09T14:02:28.738Z",
    level: "info",
    region: "Singapore",
    result: "200",
    ms: "351",
    message: `GET ${URL}`,
  },
];

const TEXT: Record<LogLevel, string> = {
  info: "text-status-up-foreground",
  warning: "text-status-degraded-foreground",
  error: "text-status-down-foreground",
};

export default function CheckHistory() {
  const [checks, setChecks] = useState<Check[]>();

  // Load in the browser: the server does not know the reader's time zone.
  useEffect(() => setChecks(CHECKS), []);

  return (
    <LogView
      label="Check history"
      state={checks ? undefined : <LogSkeleton rows={3} />}
    >
      {checks?.map(({ at, level, region, result, ms, message }) => (
        <LogRow key={at} level={level}>
          <LogTime iso={at} />
          <LogCell width={10} muted>
            {region}
          </LogCell>
          <LogCell width={8}>
            <span className={TEXT[level]}>{result}</span>
          </LogCell>
          <LogCell width={9} align="end">
            {ms} ms
          </LogCell>
          <LogCell muted={level === "info"}>{message}</LogCell>
        </LogRow>
      ))}
    </LogView>
  );
}
