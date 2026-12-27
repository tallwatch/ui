"use client";

import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type BadgeProps = ComponentProps<typeof Badge>;

const LABELS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  ...STATE_LABEL,
  success: "Paid",
  warning: "Expires in 14 days",
  danger: "Delivery failed",
  info: "Scheduled",
  default: "New",
  secondary: "Free plan",
  outline: "Production",
};

const CONTROLS = {
  variant: keysOf(LABELS),
  weight: keysOf<NonNullable<BadgeProps["weight"]>>({ medium: true, normal: true }),
  loading: [false, true],
} as const;

export default function BadgePlayground() {
  return (
    <Playground
      controls={CONTROLS}
      defaults={{ weight: "medium" }}
      code={(props, { variant }) => `import { Badge } from "@tallwatch/ui/primitives/badge";

<Badge${props}>${LABELS[variant]}</Badge>`}
    >
      {(props) => <Badge {...props}>{LABELS[props.variant]}</Badge>}
    </Playground>
  );
}
