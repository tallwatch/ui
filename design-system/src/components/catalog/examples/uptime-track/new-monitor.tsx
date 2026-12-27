"use client";

import { periodUptime } from "@tallwatch/ui/lib/uptime-days";
import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";

const TODAY = Date.UTC(2026, 11, 9);
const FIRST_CHECK = 12;

const DAYS: UptimeDay[] = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(TODAY - (89 - i) * 86_400_000).toISOString().slice(0, 10),
  uptimePct: 89 - i > FIRST_CHECK ? null : 100,
  downSec: 0,
  degradedSec: 0,
  maintenanceSec: 0,
  partial: i === 89,
}));

export default function NewMonitor() {
  const pct = periodUptime(DAYS);

  return (
    <UptimeTrack
      days={DAYS}
      label="Gift cards"
      summary={pct === null ? "No data yet" : `${pct}% uptime`}
    />
  );
}
