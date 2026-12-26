"use client";

import { Separator } from "@tallwatch/ui/primitives/separator";
import { SpecimenSection } from "../specimen-layout";

const HORIZONTAL_CODE = `import { Separator } from "@tallwatch/ui/primitives/separator";

<div className="flex flex-col gap-3">
  <span>Checks</span>
  <Separator />
  <span>Incidents</span>
</div>`;

const VERTICAL_CODE = `<div className="flex h-5 items-center gap-3">
  <span>Frankfurt</span>
  <Separator orientation="vertical" />
  <span>182 ms</span>
  <Separator orientation="vertical" />
  <span>12s ago</span>
</div>`;

export default function SeparatorSpecimen() {
  return (
    <>
      <SpecimenSection title="Horizontal" note="The gap above and below comes from the layout around it." code={HORIZONTAL_CODE}>
        <div className="flex w-full max-w-md flex-col gap-3">
          <span className="text-sm">Checks</span>
          <Separator />
          <span className="text-sm">Incidents</span>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Vertical" note="Between short facts on one line." code={VERTICAL_CODE}>
        <div className="flex h-5 items-center gap-3 text-sm">
          <span>Frankfurt</span>
          <Separator orientation="vertical" />
          <span>182 ms</span>
          <Separator orientation="vertical" />
          <span className="text-muted-foreground">12s ago</span>
        </div>
      </SpecimenSection>
    </>
  );
}
