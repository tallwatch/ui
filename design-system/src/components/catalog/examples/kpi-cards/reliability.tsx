"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

export default function Reliability() {
  return (
    <KpiGroup role="group" aria-label="Storefront, last 30 days">
      <KpiTile
        label="Uptime"
        value={99.95}
        unit="%"
        delta={{ delta: 0.02, unit: "%" }}
      />
      <KpiTile
        label="Downtime"
        value={18}
        unit="min"
        delta={{ delta: -9, unit: "min", higherIsBetter: false }}
      />
      <KpiTile
        label="Incidents"
        value={2}
        delta={{ delta: 1, higherIsBetter: false }}
      />
      <KpiTile
        label="Response"
        value={310}
        unit="ms"
        delta={{
          delta: 3,
          unit: "ms",
          higherIsBetter: false,
          flatThreshold: 5,
        }}
      />
    </KpiGroup>
  );
}
