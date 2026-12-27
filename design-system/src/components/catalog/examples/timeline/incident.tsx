"use client";

import {
  Bell,
  CircleCheck,
  TriangleAlert,
  User,
} from "@tallwatch/ui/icons";
import {
  Timeline,
  TimelineItem,
  TimelineList,
} from "@tallwatch/ui/primitives/timeline";

const at = (time: string) => (
  <time dateTime={`2026-12-09T${time}Z`}>{time}</time>
);

export default function IncidentTimeline() {
  return (
    <Timeline>
      <TimelineList>
        <TimelineItem
          icon={CircleCheck}
          state="up"
          time={at("14:13")}
          title="Resolved"
        >
          Storefront answers from every region again. It was down for 11
          minutes.
        </TimelineItem>
        <TimelineItem
          icon={User}
          state="degraded"
          time={at("14:06")}
          title="Acknowledged"
          actor="Alex Morgan"
        />
        <TimelineItem icon={Bell} time={at("14:04")} title="Alert sent">
          Slack #incidents, and an email to Alex Morgan, who is on call.
        </TimelineItem>
        <TimelineItem
          icon={TriangleAlert}
          state="down"
          time={at("14:02")}
          title="Incident opened"
        >
          Frankfurt, Ashburn and Singapore got no answer within 15 seconds.
        </TimelineItem>
      </TimelineList>
    </Timeline>
  );
}
