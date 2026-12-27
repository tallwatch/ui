"use client";

import {
  CircleCheck,
  CirclePause,
  CirclePlay,
  Clock,
  Plus,
  Settings,
  Timer,
  TriangleAlert,
} from "@tallwatch/ui/icons";
import {
  Timeline,
  TimelineItem,
  TimelineList,
} from "@tallwatch/ui/primitives/timeline";
import type { ComponentProps } from "react";

type Event = Pick<
  ComponentProps<typeof TimelineItem>,
  "icon" | "state" | "title"
> & { time: string };

const EVENTS: Event[] = [
  { icon: CircleCheck, state: "up", time: "16:40", title: "Back up" },
  { icon: TriangleAlert, state: "down", time: "16:31", title: "Went down" },
  { icon: Timer, state: "degraded", time: "15:12", title: "Answers slowly" },
  {
    icon: Settings,
    state: "maintenance",
    time: "13:00",
    title: "Maintenance started",
  },
  { icon: Clock, state: "unknown", time: "11:20", title: "No checks yet" },
  { icon: CirclePlay, time: "11:19", title: "Checks resumed" },
  { icon: CirclePause, state: "paused", time: "10:02", title: "Paused" },
  { icon: Plus, time: "10:00", title: "Monitor created" },
];

export default function MonitorHistory() {
  return (
    <Timeline>
      <TimelineList>
        {EVENTS.map((event) => (
          <TimelineItem key={event.time} {...event} />
        ))}
      </TimelineList>
    </Timeline>
  );
}
