"use client";

import { Bell } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@tallwatch/ui/primitives/alert";
import { Button } from "@tallwatch/ui/primitives/button";
import type { ComponentProps } from "react";
import { toast } from "sonner";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Variant = NonNullable<ComponentProps<typeof Alert>["variant"]>;

const ALERTS: Record<Variant, { title: string; description: string; action: string; done: string }> = {
  warning: {
    title: "#incidents is failing",
    description: "The last 3 alerts did not arrive.",
    action: "Pause channel",
    done: "Channel paused",
  },
  danger: {
    title: "Renewal payment failed",
    description: "Update your card by December 30 to keep the Pro plan.",
    action: "Update card",
    done: "Opens the card form",
  },
  info: {
    title: "In maintenance until 16:00",
    description: "Checks keep running, but a failure alerts no one.",
    action: "End now",
    done: "Maintenance ended",
  },
  success: {
    title: "Domain verified",
    description: "status.harborpine.example now shows your page.",
    action: "Open page",
    done: "Opens the status page",
  },
  default: {
    title: "Get alerts in Slack",
    description: "Acknowledge outages from the alert.",
    action: "Connect Slack",
    done: "Slack connected",
  },
};

const CONTROLS = {
  variant: keysOf<Variant>(ALERTS),
  AlertDescription: [true, false],
  AlertAction: [true, false],
} as const;

type Values = { variant: Variant; AlertDescription: boolean; AlertAction: boolean };

function code(props: string, values: Values) {
  const { title, description, action } = ALERTS[values.variant];
  const neutral = values.variant === "default";
  const parts = ["Alert", values.AlertAction && "AlertAction", values.AlertDescription && "AlertDescription", "AlertTitle"];
  const icon = `import { Bell } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
`;
  const text = `
  <AlertDescription>
    ${description}
  </AlertDescription>`;
  const button = `
  <AlertAction>
    <Button variant="outline" size="sm">${action}</Button>
  </AlertAction>`;
  return `${neutral ? icon : ""}import {
  ${parts.filter(Boolean).join(",\n  ")},
} from "@tallwatch/ui/primitives/alert";
${values.AlertAction ? 'import { Button } from "@tallwatch/ui/primitives/button";\n' : ""}
<Alert${props} role="status">${neutral ? "\n  <Icon icon={Bell} />" : ""}
  <AlertTitle>${title}</AlertTitle>${values.AlertDescription ? text : ""}${values.AlertAction ? button : ""}
</Alert>`;
}

export default function AlertPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, values) => code(values.variant === "default" ? "" : ` variant="${values.variant}"`, values)}
    >
      {({ variant, ...show }) => {
        const { title, description, action, done } = ALERTS[variant];
        return (
          <Alert variant={variant} role="status">
            {variant === "default" ? <Icon icon={Bell} /> : null}
            <AlertTitle>{title}</AlertTitle>
            {show.AlertDescription ? <AlertDescription>{description}</AlertDescription> : null}
            {show.AlertAction ? (
              <AlertAction>
                <Button variant="outline" size="sm" onClick={() => toast(done)}>
                  {action}
                </Button>
              </AlertAction>
            ) : null}
          </Alert>
        );
      }}
    </Playground>
  );
}
