"use client";

import { type UptimeDay, UptimeTrack } from "@tallwatch/ui/primitives/uptime-track";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Variant = NonNullable<ComponentProps<typeof UptimeTrack>["variant"]>;

const CONTROLS = {
  variant: keysOf<Variant>({ full: true, compact: true }),
  showDegraded: [true, false],
} as const;

const TODAY = Date.UTC(2026, 11, 9);
const NOTABLE: Record<number, Partial<UptimeDay>> = {
  4: { degradedSec: 32_400 },
  9: { uptimePct: 87.5, downSec: 10_800 },
  20: { degradedSec: 14_400 },
  29: { maintenanceSec: 21_600 },
  53: { uptimePct: 81.25, downSec: 16_200, degradedSec: 14_400 },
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

export default function UptimeTrackPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { variant, showDegraded }) => `import { UptimeTrack } from "@tallwatch/ui/primitives/uptime-track";

<UptimeTrack${variant === "full" ? "" : ' variant="compact"'}${showDegraded ? "" : " showDegraded={false}"} days={days} label="Storefront" />`}
    >
      {(props) => <UptimeTrack {...props} days={DAYS} label="Storefront" />}
    </Playground>
  );
}
