"use client";

import { ActionButton, type ActionState } from "@tallwatch/ui/primitives/action-button";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Props = ComponentProps<typeof ActionButton>;

const CONTROLS = {
  state: keysOf<ActionState>({ pending: true, idle: true, success: true, error: true }),
  variant: keysOf<NonNullable<Props["variant"]>>({
    default: true,
    outline: true,
    secondary: true,
    ghost: true,
    dashed: true,
    destructive: true,
    link: true,
    crumb: true,
  }),
  size: ["default", "xs", "sm", "lg"],
} as const;

const code = (props: string) => `import { ActionButton } from "@tallwatch/ui/primitives/action-button";

<ActionButton${props}
  pendingLabel="Sending"
  successLabel="Alert sent"
  errorLabel="Not sent"
  onClick={sendTestAlert}
>
  Send test alert
</ActionButton>`;

export default function ActionButtonPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <ActionButton {...props} pendingLabel="Sending" successLabel="Alert sent" errorLabel="Not sent">
          Send test alert
        </ActionButton>
      )}
    </Playground>
  );
}
