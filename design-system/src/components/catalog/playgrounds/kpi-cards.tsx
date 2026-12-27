"use client";

import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";
import type { ComponentProps } from "react";
import { Playground } from "../playground";

type Columns = `${NonNullable<ComponentProps<typeof KpiGroup>["columns"]>}`;

const TILES: ComponentProps<typeof KpiTile>[] = [
  { label: "CPU", value: 42, unit: "%", delta: { delta: 6, unit: "%", higherIsBetter: false } },
  { label: "Memory", value: 81, unit: "%", delta: { delta: -3, unit: "%", higherIsBetter: false } },
  { label: "Disk", value: 64, unit: "%", delta: { delta: 0, unit: "%", higherIsBetter: false } },
  { label: "Swap", value: 12, unit: "%", delta: { delta: 2, unit: "%", higherIsBetter: false } },
];

const CONTROLS = {
  columns: ["4", "3", "2"] satisfies Columns[],
  meter: [false, true],
  pending: [false, true],
} as const;

const code = (_: string, { columns, meter, pending }: { columns: Columns; meter: boolean; pending: boolean }) =>
  `import { KpiGroup, KpiTile } from "@tallwatch/ui/primitives/kpi-cards";

<KpiGroup${columns === "4" ? "" : ` columns={${columns}}`}>
  <KpiTile
    label="CPU"
    value={42}
    unit="%"
    delta={{ delta: 6, unit: "%", higherIsBetter: false }}${meter ? "\n    meter" : ""}${pending ? "\n    pending" : ""}
  />
</KpiGroup>`;

export default function KpiCardsPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ columns, meter, pending }) => (
        <div className="w-full">
          <KpiGroup columns={Number(columns) as 2 | 3 | 4} role="group" aria-label="Server">
            {TILES.slice(0, Number(columns)).map((tile) => (
              <KpiTile key={tile.label} {...tile} meter={meter} pending={pending} />
            ))}
          </KpiGroup>
        </div>
      )}
    </Playground>
  );
}
