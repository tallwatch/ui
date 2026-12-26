"use client";

import { periodUptime } from "@tallwatch/ui/lib/uptime-track";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { type UptimeDay, UptimeTrack } from "@tallwatch/ui/primitives/uptime-track";
import { UptimeTrackSkeleton } from "@tallwatch/ui/primitives/uptime-track-skeleton";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME, MONITORS } from "./fixtures";

// Fixed end date so server and client render identical fixtures.
const END = Date.UTC(2026, 11, 2);
const incident = (at: string, lasted: string) => ({ href: "#incident", label: `Incident at ${at} UTC \u00b7 ${lasted}` });

const series = (special: Record<number, Partial<UptimeDay>>, firstDay = 0): UptimeDay[] =>
  Array.from({ length: 90 }, (_, i) => ({
    date: new Date(END - (89 - i) * 86_400_000).toISOString().slice(0, 10),
    uptimePct: i < firstDay ? null : 100,
    downSec: 0,
    degradedSec: 0,
    maintenanceSec: 0,
    partial: i === 89,
    ...special[i],
  }));

const MIXED = series(
  {
    36: { uptimePct: 98.19, downSec: 1560, incidents: [incident("09:41", "26m")] },
    60: { maintenanceSec: 7200 },
    70: { degradedSec: 1800 },
    80: { uptimePct: 99.23, downSec: 660, incidents: [incident("14:02", "11m")] },
  },
  20,
);
// Down from 18:00 until 09:00 two days later, then again for 3 hours that afternoon.
const LONG_ONE = incident("18:00", "1d 15h");
const OUTAGE = series({
  84: { uptimePct: 75, downSec: 21_600, incidents: [LONG_ONE] },
  85: { uptimePct: 0, downSec: 86_400, incidents: [LONG_ONE] },
  86: { uptimePct: 50, downSec: 43_200, incidents: [LONG_ONE, incident("14:02", "3h")] },
});
const NEW_MONITOR = series({}, 89);

const summary = (days: readonly UptimeDay[]) => `${periodUptime(days)}% uptime`;

const PUBLIC_CODE = `import { periodUptime } from "@tallwatch/ui/lib/uptime-track";
import { UptimeTrack } from "@tallwatch/ui/primitives/uptime-track";

<UptimeTrack
  days={days}
  label={monitor.name}
  summary={\`\${periodUptime(days)}% uptime\`}
  showDegraded={false}
/>`;

const TEAM_CODE = `<UptimeTrack
  days={days}
  label={monitor.name}
  title={<><Badge variant="degraded">Degraded</Badge> {monitor.name}</>}
  summary={summary}
/>`;

const COMPACT_CODE = `import { UptimeTrackSkeleton } from "@tallwatch/ui/primitives/uptime-track-skeleton";

{days ? <UptimeTrack variant="compact" days={days} label={monitor.name} /> : <UptimeTrackSkeleton />}`;

const EDGE_CODE = `<UptimeTrack days={days} label={monitor.name} summary={summary} showDegraded={false} />`;

export default function UptimeTrackSpecimen() {
  return (
    <>
      <SpecimenSection title="On a status page" note="Move along the bars with the pointer or the arrow keys to read each day." align="stretch" code={PUBLIC_CODE}>
        <UptimeTrack days={MIXED} label={MONITORS[0]} summary={summary(MIXED)} showDegraded={false} />
      </SpecimenSection>
      <SpecimenSection title="For the team" note="Degraded time shows as an amber cap. The title can hold more than the name." align="stretch" code={TEAM_CODE}>
        <UptimeTrack
          days={MIXED}
          label={LONG_NAME}
          title={
            <span className="flex min-w-0 items-center gap-2">
              <Badge variant="degraded">Degraded</Badge>
              <span className="truncate">{LONG_NAME}</span>
            </span>
          }
          summary={summary(MIXED)}
        />
      </SpecimenSection>
      <SpecimenSection title="In a table row" note="The placeholder has the same size, so the row does not shift when the days arrive." code={COMPACT_CODE}>
        <div className="flex w-full max-w-92 flex-col gap-4">
          <UptimeTrack variant="compact" days={MIXED} label={MONITORS[0]} />
          <UptimeTrackSkeleton />
        </div>
      </SpecimenSection>
      <SpecimenSection title="A long outage and a new monitor" note="A day with two incidents opens a menu of both. Days before the first check are gray." align="stretch" code={EDGE_CODE}>
        <div className="flex flex-col gap-5">
          <UptimeTrack days={OUTAGE} label="Returns portal" summary={summary(OUTAGE)} showDegraded={false} />
          <UptimeTrack days={NEW_MONITOR} label="Gift cards" summary={summary(NEW_MONITOR)} showDegraded={false} />
        </div>
      </SpecimenSection>
    </>
  );
}
