"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";

type Columns = `${NonNullable<ComponentProps<typeof KpiGroup>["columns"]>}`;

// The Storefront over 30 days: outages of 11 and 7 minutes.
const TILES: ComponentProps<typeof KpiTile>[] = [
  { label: "Uptime", value: 99.95, unit: "%", delta: { delta: 0.02, unit: "%" } },
  { label: "Downtime", value: 18, unit: "min", delta: { delta: -9, unit: "min", higherIsBetter: false } },
  { label: "Incidents", value: 2, delta: { delta: -1, higherIsBetter: false } },
  { label: "Avg response", value: 310, unit: "ms", delta: { delta: 14, unit: "ms", higherIsBetter: false, flatThreshold: 5 } },
];

const TILE_CODE = [
  `label="Uptime" value={99.95} unit="%" delta={{ delta: 0.02, unit: "%" }}`,
  `label="Downtime" value={18} unit="min" delta={{ delta: -9, unit: "min", higherIsBetter: false }}`,
  `label="Incidents" value={2} delta={{ delta: -1, higherIsBetter: false }}`,
  `label="Avg response" value={310} unit="ms" delta={{ delta: 14, unit: "ms", higherIsBetter: false, flatThreshold: 5 }}`,
];

const METER_CODE = `<KpiGroup>
  <KpiTile meter label="CPU" value={42} unit="%" />
  <KpiTile meter label="Memory" value={81} unit="%" />
  <KpiTile meter label="Disk" value={100} unit="%" />
  <KpiTile meter={{ pct: 40, of: "24h peak" }} label="Network (in)" value="1.2" unit="MB/s" />
</KpiGroup>`;

const MISSING_CODE = `<KpiGroup columns={3}>
  <KpiTile label="MRR" value={data?.mrr ?? null} pending={!data} />
  <KpiTile label="Uptime" value={null} />
  <KpiTile meter label="Memory" value={null} />
</KpiGroup>`;

export default function KpiCardsSpecimen() {
  return (
    <>
      <Playground
        controls={{ columns: ["3", "2", "4"] satisfies Columns[], pending: [false, true] }}
        code={(_, { columns, pending }) => `import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

<KpiGroup columns={${columns}}>
${TILE_CODE.slice(0, Number(columns))
  .map((props) => `  <KpiTile ${props}${pending ? " pending" : ""} />`)
  .join("\n")}
</KpiGroup>`}
      >
        {({ columns, pending }) => (
          <div className="w-full">
            <KpiGroup columns={Number(columns) as 2 | 3 | 4} aria-label="Reliability" role="group">
              {TILES.slice(0, Number(columns)).map((tile) => (
                <KpiTile key={tile.label} {...tile} pending={pending} />
              ))}
            </KpiGroup>
          </div>
        )}
      </Playground>
      <SpecimenSection
        title="Share of capacity"
        note="The ring turns amber from 80% and red when full. A rate has no limit, so its ring compares with the highest value and stays neutral."
        align="stretch"
        code={METER_CODE}
      >
        <KpiGroup aria-label="Server" role="group">
          <KpiTile meter label="CPU" value={42} unit="%" />
          <KpiTile meter label="Memory" value={81} unit="%" />
          <KpiTile meter label="Disk" value={100} unit="%" />
          <KpiTile meter={{ pct: 40, of: "24h peak" }} label="Network (in)" value="1.2" unit="MB/s" />
        </KpiGroup>
      </SpecimenSection>
      <SpecimenSection
        title="Loading and missing"
        note="A value that is loading holds its place. A value that does not exist is a dash, never a zero."
        align="stretch"
        code={MISSING_CODE}
      >
        <KpiGroup columns={3} aria-label="Missing values" role="group">
          <KpiTile label="MRR" value={null} pending />
          <KpiTile label="Uptime" value={null} />
          <KpiTile meter label="Memory" value={null} />
        </KpiGroup>
      </SpecimenSection>
    </>
  );
}
