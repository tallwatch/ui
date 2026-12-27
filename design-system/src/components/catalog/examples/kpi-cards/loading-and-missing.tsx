"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

export default function LoadingAndMissing() {
  return (
    <KpiGroup columns={3} role="group" aria-label="Image CDN">
      <KpiTile label="Average response" value={null} pending />
      <KpiTile label="Uptime" value={null} />
      <KpiTile meter label="Cache in use" value={null} />
    </KpiGroup>
  );
}
