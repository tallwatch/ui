"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { useState } from "react";

// Classes are written out so Tailwind finds them.
const DURATIONS = [
  { name: "duration-100", use: "Dialogs, menus, popovers and tooltips, in and out" },
  { name: "duration-120", use: "Hover, press and any change of color" },
  { name: "duration-180", use: "Switches, accordions, the sidebar, and a sheet leaving" },
  { name: "duration-240", use: "A meter filling and a number rolling" },
  { name: "duration-300", use: "A sheet coming in, which has the furthest to go" },
] as const;

export function Durations() {
  const [moved, setMoved] = useState(false);
  return (
    <div className="not-typeset mt-4">
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>Five durations, one curve</PanelTitle>
          </PanelHeading>
          <PanelActions>
            <Button variant="secondary" size="sm" onClick={() => setMoved((m) => !m)}>
              Play
            </Button>
          </PanelActions>
        </PanelHeader>
        <PanelContent padding="none">
          <div className="divide-y divide-border">
            {DURATIONS.map((step) => (
              <div key={step.name} className="flex flex-col gap-2 px-4 py-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <code className="font-mono text-sm">{step.name}</code>
                  <span className="text-xs text-muted-foreground">{step.use}</span>
                </div>
                <div className="h-6 rounded-md bg-muted p-1">
                  <div
                    className={`flex h-full transition-all ease-out motion-reduce:transition-none ${step.name} ${moved ? "w-full" : "w-4"}`}
                  >
                    <span className="ms-auto size-4 rounded-xs bg-foreground" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PanelContent>
      </Panel>
    </div>
  );
}
