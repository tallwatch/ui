"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

export default function ServerCapacity() {
  return (
    <KpiGroup role="group" aria-label="Server now">
      <KpiTile meter label="CPU" value={42} unit="%" />
      <KpiTile
        meter
        label="Memory"
        value={81}
        unit="%"
        title="13.0 GB of 16.0 GB"
      />
      <KpiTile meter label="Disk" value={100} unit="%" />
      <KpiTile
        meter={{ pct: 40, of: "24h peak" }}
        label="Network"
        value={1.2}
        unit="MB/s"
      />
    </KpiGroup>
  );
}
