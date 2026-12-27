"use client";

import { periodUptime } from "@tallwatch/ui/lib/uptime-days";
import { Badge } from "@tallwatch/ui/primitives/badge";
import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";

const NAME = "Checkout API, with gift cards, discount codes and store credit";
const TODAY = Date.UTC(2026, 11, 9);

const NOTABLE: Record<number, Partial<UptimeDay>> = {
  0: { degradedSec: 9000 },
  1: { degradedSec: 32_400 },
  2: { uptimePct: 93.75, downSec: 5400, degradedSec: 14_400 },
  29: { maintenanceSec: 7200 },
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

export default function TeamUptime() {
  return (
    <UptimeTrack
      days={DAYS}
      label={NAME}
      title={
        <span className="flex min-w-0 items-center gap-2">
          <Badge variant="degraded">Degraded</Badge>
          <span className="truncate">{NAME}</span>
        </span>
      }
      summary={`${periodUptime(DAYS)}% uptime`}
    />
  );
}
