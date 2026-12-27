"use client";

import { CircleAlert } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import { LogCell, LogRow, LogView } from "@tallwatch/ui/primitives/log-view";
import { LogSkeleton, LogTime } from "@tallwatch/ui/primitives/log-view-parts";
import { useState } from "react";

const LINES = [
  { at: "2026-12-09T14:02:31.418Z", message: "Indexed 1,204 products" },
  { at: "2026-12-09T14:02:29.306Z", message: "Reading the product feed" },
  { at: "2026-12-09T14:02:28.951Z", message: "Search index started" },
];

export default function LoadingAndFailed() {
  const [status, setStatus] = useState<"failed" | "retrying" | "ready">(
    "failed",
  );
  const retry = () => {
    setStatus("retrying");
    setTimeout(() => setStatus("ready"), 1500);
  };

  const failed = (
    <Empty size="sm">
      <EmptyHeader>
        <EmptyMedia>
          <Icon icon={CircleAlert} />
        </EmptyMedia>
        <EmptyTitle>Could not load the logs</EmptyTitle>
        <EmptyDescription>
          The server did not answer in time.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <ActionButton
          variant="outline"
          size="sm"
          state={status === "retrying" ? "pending" : "idle"}
          pendingLabel="Retrying"
          successLabel="Loaded"
          errorLabel="Failed again"
          onClick={retry}
        >
          Retry
        </ActionButton>
      </EmptyContent>
    </Empty>
  );

  return (
    <div className="flex w-full flex-col gap-4">
      <div role="status">
        <span className="sr-only">Loading checkout logs</span>
        <LogView label="Checkout API logs" state={<LogSkeleton rows={3} />} />
      </div>
      <LogView
        label="Product search logs"
        state={status === "ready" ? undefined : failed}
      >
        {LINES.map(({ at, message }) => (
          <LogRow key={at}>
            <LogTime iso={at} />
            <LogCell>{message}</LogCell>
          </LogRow>
        ))}
      </LogView>
    </div>
  );
}
