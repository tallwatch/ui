"use client";

import { LogCell, type LogLevel, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import { LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import { useEffect, useState } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const LABELS: Record<LogLevel, string> = { info: "Info", warning: "Warning", error: "Error" };
const CONTROLS = { level: keysOf(LABELS), active: [false, true] } as const;

const LINES = [
  { at: "2026-12-09T14:02:31.418Z", message: "POST /checkout 502 in 1874ms" },
  { at: "2026-12-09T14:02:27.211Z", message: "GET /p/linen-apron 200 in 82ms" },
];

const code = (props: string) => `import { LogCell, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import { LogTime } from "@tallwatch/ui/primitives/log-view-parts";

<LogView label="Storefront logs">
  <LogRow${props} onOpen={openLine}>
    <LogTime iso={line.at} />
    <LogCell width={8}>{line.label}</LogCell>
    <LogCell>{line.message}</LogCell>
  </LogRow>
</LogView>`;

export default function LogViewPlayground() {
  // Times print in the reader's time zone, which the server render cannot know.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <Playground controls={CONTROLS} defaults={{ level: "info" }} code={code}>
      {(props) => (
        <div className="w-full">
          <LogView label="Storefront logs" state={mounted ? undefined : <LogSkeleton rows={2} />}>
            {LINES.map(({ at, message }, i) => (
              <LogRow key={at} {...(i === 0 ? props : {})}>
                <LogTime iso={at} />
                <LogCell width={8}>{LABELS[i === 0 ? props.level : "info"]}</LogCell>
                <LogCell>{message}</LogCell>
              </LogRow>
            ))}
          </LogView>
        </div>
      )}
    </Playground>
  );
}
