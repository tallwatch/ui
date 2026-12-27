"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

const USD = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const;

export default function ShopThisMonth() {
  return (
    <KpiGroup columns={3} role="group" aria-label="Harbor & Pine this month">
      <KpiTile
        label="Revenue"
        value={48_210}
        valueFormat={USD}
        delta={{
          delta: 3_150,
          formatValue: (n) => `$${n.toLocaleString("en-US")}`,
        }}
      />
      <KpiTile
        label="Visits"
        value={1_240_000}
        valueFormat={{ notation: "compact", maximumFractionDigits: 2 }}
        delta={{ delta: -4.2, unit: "%" }}
      />
      <KpiTile
        label="Orders"
        value={1_284}
        delta={{ delta: 6.1, unit: "%" }}
      />
    </KpiGroup>
  );
}
