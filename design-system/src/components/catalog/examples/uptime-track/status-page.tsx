"use client";

import { periodUptime } from "@tallwatch/ui/lib/uptime-days";
import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";

const TODAY = Date.UTC(2026, 11, 9);

// Keyed by how many days ago it was. Every other day was fully up.
const NOTABLE: Record<number, Partial<UptimeDay>> = {
  9: { uptimePct: 99.23, downSec: 660 },
  29: { maintenanceSec: 7200 },
  53: { uptimePct: 81.94, downSec: 15_600 },
};

const DAYS: UptimeDay[] = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(TODAY - (89 - i) * 86_400_000).toISOString().slice(0, 10),
  uptimePct: 100,
  downSec: 0,
  degradedSec: 0,
  maintenanceSec: 0,
  partial: i === 89,
  ...NOTABLE[89 - i],
}));

export default function ServiceUptime() {
  return (
    <UptimeTrack
      days={DAYS}
      label="Storefront"
      summary={`${periodUptime(DAYS)}% uptime`}
      showDegraded={false}
    />
  );
}
