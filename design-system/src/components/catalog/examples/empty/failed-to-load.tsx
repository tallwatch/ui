"use client";

import { CircleAlert } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  ActionButton,
  type ActionState,
} from "@tallwatch/ui/primitives/action-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import { useState } from "react";

export default function FailedMonitors() {
  const [state, setState] = useState<ActionState>("idle");

  // Stands in for a request that fails again.
  const retry = () => {
    setState("pending");
    setTimeout(() => setState("error"), 1500);
  };

  return (
    <Empty role="status">
      <EmptyHeader>
        <EmptyMedia>
          <Icon icon={CircleAlert} />
        </EmptyMedia>
        <EmptyTitle>Couldn't load monitors</EmptyTitle>
        <EmptyDescription>
          Check your connection and try again.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <ActionButton
          variant="outline"
          size="sm"
          state={state}
          pendingLabel="Retrying"
          successLabel="Loaded"
          errorLabel="Still failing"
          onClick={retry}
        >
          Retry
        </ActionButton>
      </EmptyContent>
    </Empty>
  );
}
