"use client";

import { Bell, CircleCheck, CirclePause, Clock, Plus, Settings, TriangleAlert, User } from "@tallwatch/ui/icons";
import { Timeline, TimelineItem, TimelineList } from "@tallwatch/ui/primitives/timeline";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type State = NonNullable<ComponentProps<typeof TimelineItem>["state"]> | "none";

const EVENTS = {
  none: { icon: Bell, iconName: "Bell", title: "Alert sent", detail: "Slack #incidents and one email." },
  up: { icon: CircleCheck, iconName: "CircleCheck", title: "Resolved", detail: "Down for 11 minutes." },
  degraded: { icon: User, iconName: "User", title: "Acknowledged", detail: "Rolling back the last deploy." },
  down: { icon: TriangleAlert, iconName: "TriangleAlert", title: "Incident opened", detail: "No answer in 3 regions." },
  maintenance: { icon: Settings, iconName: "Settings", title: "Maintenance started", detail: "Ends at 15:00." },
  paused: { icon: CirclePause, iconName: "CirclePause", title: "Paused", detail: "No checks until someone resumes it." },
  unknown: { icon: Clock, iconName: "Clock", title: "Checks resumed", detail: "Waiting for the first result." },
} satisfies Record<State, object>;

const CONTROLS = {
  state: keysOf<State>(EVENTS),
  actor: [false, true],
  children: [true, false],
} as const;

const code = (_: string, { state, actor, children }: { state: State; actor: boolean; children: boolean }) => {
  const { iconName, title, detail } = EVENTS[state];
  return `import { ${iconName}, Plus } from "@tallwatch/ui/icons";
import {
  Timeline,
  TimelineItem,
  TimelineList,
} from "@tallwatch/ui/primitives/timeline";

<Timeline>
  <TimelineList>
    <TimelineItem
      icon={${iconName}}${state === "none" ? "" : `\n      state="${state}"`}
      time="14:02"
      title="${title}"${actor ? '\n      actor="Alex Morgan"' : ""}
    ${children ? `>\n      ${detail}\n    </TimelineItem>` : "/>"}
    <TimelineItem icon={Plus} time="10:00" title="Monitor created" />
  </TimelineList>
</Timeline>`;
};

export default function TimelinePlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ state, actor, children }) => {
        const { icon, title, detail } = EVENTS[state];
        return (
          <div className="w-full max-w-md">
            <Timeline>
              <TimelineList>
                <TimelineItem
                  icon={icon}
                  state={state === "none" ? undefined : state}
                  time="14:02"
                  title={title}
                  actor={actor ? "Alex Morgan" : undefined}
                >
                  {children ? detail : undefined}
                </TimelineItem>
                <TimelineItem icon={Plus} time="10:00" title="Monitor created" />
              </TimelineList>
            </Timeline>
          </div>
        );
      }}
    </Playground>
  );
}
