"use client";

import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";

const MONITORS = [
  { name: "Storefront", state: "up" },
  { name: "Checkout API", state: "degraded" },
  { name: "Order queue worker", state: "up" },
] as const;

export default function MonitorList() {
  return (
    <Panel>
      <PanelHeader>
        <PanelHeading>
          <PanelTitle>Monitors</PanelTitle>
        </PanelHeading>
      </PanelHeader>
      <PanelContent padding="none">
        <ul className="divide-y divide-border text-sm">
          {MONITORS.map(({ name, state }) => (
            <li
              key={name}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              {name}
              <Badge variant={state}>{STATE_LABEL[state]}</Badge>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  );
}
