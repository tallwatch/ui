"use client";

import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";
import { useState } from "react";

const TODAY = Date.UTC(2026, 11, 9);
const LONG = { href: "/incidents/41", label: "18:00 UTC, down for 1d 15h" };
const SHORT = { href: "/incidents/42", label: "14:02 UTC, down for 3h" };

const NOTABLE: Record<number, Partial<UptimeDay>> = {
  5: { uptimePct: 75, downSec: 21_600, incidents: [LONG] },
  4: { uptimePct: 0, downSec: 86_400, incidents: [LONG] },
  3: { uptimePct: 50, downSec: 43_200, incidents: [LONG, SHORT] },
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

export default function OpenIncidents() {
  const [opened, setOpened] = useState<string | null>(null);

  return (
    <div className="flex w-full flex-col gap-4">
      <UptimeTrack
        days={DAYS}
        label="Order queue worker"
        summary="98.05% uptime"
        // In an app this is router.push.
        onNavigate={setOpened}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {opened ? `Opens ${opened}` : "Pick one of the red days."}
      </p>
    </div>
  );
}
