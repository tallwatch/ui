"use client";

import { FleetStateBar } from "@tallwatch/ui/primitives/fleet-state-bar";
import Link from "next/link";

export default function MonitorsByState() {
  return (
    <FleetStateBar
      counts={{ up: 24, degraded: 1, down: 2, paused: 1 }}
      link={(state) => <Link href={`#${state}`} />}
    />
  );
}
