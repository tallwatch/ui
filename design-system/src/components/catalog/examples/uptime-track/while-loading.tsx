"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";
import { UptimeTrackSkeleton } from "@tallwatch/ui/primitives/uptime-track-skeleton";
import { useState } from "react";

const TODAY = Date.UTC(2026, 11, 9);

const DAYS: UptimeDay[] = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(TODAY - (89 - i) * 86_400_000).toISOString().slice(0, 10),
  uptimePct: 100,
  downSec: 0,
  degradedSec: 0,
  maintenanceSec: 0,
  partial: i === 89,
}));

export default function WhileLoading() {
  const [days, setDays] = useState<UptimeDay[] | null>(null);

  return (
    <div className="flex w-full flex-col items-start gap-4">
      {days ? (
        <UptimeTrack days={days} label="Image CDN" summary="100.00% uptime" />
      ) : (
        <UptimeTrackSkeleton variant="full" title="Image CDN" />
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setDays(days ? null : DAYS)}
      >
        {days ? "Show loading" : "Show the days"}
      </Button>
    </div>
  );
}
