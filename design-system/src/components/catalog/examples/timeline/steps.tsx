"use client";

import { Bell, Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import {
  Timeline,
  TimelineList,
  TimelineRow,
} from "@tallwatch/ui/primitives/timeline";
import { type ReactNode, useState } from "react";

const Marker = ({ children }: { children: ReactNode }) => (
  <span className="grid size-7 place-items-center rounded-md border bg-muted">
    {children}
  </span>
);

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];

export default function EscalationSteps() {
  const [count, setCount] = useState(2);

  return (
    <Timeline>
      <TimelineList>
        {PEOPLE.slice(0, count).map((person, i) => (
          <TimelineRow
            key={person}
            markerAlign="panel"
            marker={
              <Marker>
                <Icon icon={Bell} size="md" contrast="flat" aria-hidden />
              </Marker>
            }
          >
            <Panel>
              <PanelContent>
                <p className="text-sm font-medium">Alert {person}</p>
                <p className="text-sm text-muted-foreground">
                  {i === 0
                    ? "Right away"
                    : `If nobody answers after ${i * 5} minutes`}
                </p>
              </PanelContent>
            </Panel>
          </TimelineRow>
        ))}
        {count < PEOPLE.length ? (
          <TimelineRow
            markerAlign="center"
            marker={
              <Marker>
                <Icon icon={Plus} size="md" contrast="flat" aria-hidden />
              </Marker>
            }
          >
            <Button variant="outline" onClick={() => setCount(count + 1)}>
              Add step
            </Button>
          </TimelineRow>
        ) : null}
      </TimelineList>
    </Timeline>
  );
}
