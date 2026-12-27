"use client";

import { CodeView } from "@tallwatch/ui/primitives/code-block";

const PING_URL =
  "https://ping.harborpine.example/heartbeats/9f2c4e7a-1d3b-4c6e-8f0a";
const CRON_LINE = `0 3 * * * sync-orders && curl -fsS ${PING_URL}`;

export default function LongLines() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 text-sm">
      <p>Ping this address after each run.</p>
      <CodeView code={PING_URL} language="text" wrap />
      <p className="mt-3">Or add this line to your crontab.</p>
      <CodeView code={CRON_LINE} language="bash" />
    </div>
  );
}
