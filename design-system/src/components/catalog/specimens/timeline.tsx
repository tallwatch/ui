"use client";

import { Bell, CircleCheck, Plus, Radio, TriangleAlert, User } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { type DisplayState, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import { Timeline, TimelineItem, TimelineList, TimelineRow } from "@tallwatch/ui/primitives/timeline";
import type { ReactNode } from "react";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

const EVENTS_CODE = `import { Timeline, TimelineItem, TimelineList } from "@tallwatch/ui/primitives/timeline";

<Timeline>
  <TimelineList>
    <TimelineItem icon={CircleCheck} state="up" time="14:13" title="Resolved">
      All 6 regions report up again.
    </TimelineItem>
    <TimelineItem icon={User} state="degraded" time="14:06" title="Acknowledged" actor="Alex Morgan" />
  </TimelineList>
</Timeline>`;

const STATES_CODE = `<TimelineItem icon={Radio} state="down" time="14:02" title="Region reported down" />
<TimelineItem icon={Bell} time="14:03" title="Notification sent" />`;

const MARKER_CODE = `<TimelineRow marker={<Avatar size="sm"><AvatarFallback>{author}</AvatarFallback></Avatar>}>
  {comment}
</TimelineRow>
<TimelineRow markerAlign="panel" marker={marker}><Panel>...</Panel></TimelineRow>
<TimelineRow markerAlign="center" marker={marker}><Button variant="outline">Add step</Button></TimelineRow>`;

const Circle = ({ children }: { children: ReactNode }) => (
  <span className="flex size-7 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
    {children}
  </span>
);

const List = ({ children }: { children: ReactNode }) => (
  <Panel>
    <PanelContent>
      <Timeline>
        <TimelineList>{children}</TimelineList>
      </Timeline>
    </PanelContent>
  </Panel>
);

export default function TimelineSpecimen() {
  return (
    <>
      <SpecimenSection title="Event list" note="The line joins the events. A list with one event has no line." align="stretch" code={EVENTS_CODE}>
        <List>
          <TimelineItem icon={CircleCheck} state="up" time="14:13" title="Resolved">
            All 6 regions report up again.
          </TimelineItem>
          <TimelineItem icon={User} state="degraded" time="14:06" title="Acknowledged" actor="Alex Morgan" />
          <TimelineItem icon={Bell} time="14:04" title="Notification sent">
            Slack #incidents, and an email to Alex, who is on call.
          </TimelineItem>
          <TimelineItem icon={TriangleAlert} state="down" time="14:02" title="Incident opened">
            Frankfurt, Ashburn, Hillsboro and Singapore timed out after 15 seconds.
          </TimelineItem>
        </List>
      </SpecimenSection>
      <SpecimenSection title="Marker states" note="One tint for each state, and a neutral marker for events without one." align="stretch" code={STATES_CODE}>
        <List>
          {keysOf<DisplayState>(STATE_LABEL).map((state) => (
            <TimelineItem key={state} icon={Radio} state={state} time="14:02" title={STATE_LABEL[state]} />
          ))}
          <TimelineItem icon={Bell} time="14:03" title="No state" />
        </List>
      </SpecimenSection>
      <SpecimenSection title="Your own rows" note="A row can hold a comment, a panel or a button. Line its marker up with the first line or the middle of what it holds." align="stretch" code={MARKER_CODE}>
        <Timeline>
          <TimelineList>
            <TimelineRow marker={<Avatar size="sm"><AvatarFallback>Alex Morgan</AvatarFallback></Avatar>}>
              <p className="pt-1 text-sm">Rolled back the 14:01 deploy. Watching the error rate.</p>
            </TimelineRow>
            <TimelineRow markerAlign="panel" marker={<Circle><Icon icon={Bell} size="md" contrast="flat" aria-hidden /></Circle>}>
              <Panel><PanelContent padding="sm"><p className="text-sm">Step 1: alert Primary on-call right away.</p></PanelContent></Panel>
            </TimelineRow>
            <TimelineRow markerAlign="center" marker={<Circle><Icon icon={Plus} size="md" contrast="flat" aria-hidden /></Circle>}>
              <Button variant="outline">Add escalation step</Button>
            </TimelineRow>
          </TimelineList>
        </Timeline>
      </SpecimenSection>
    </>
  );
}
