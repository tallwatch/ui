"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Input } from "@tallwatch/ui/primitives/input";
import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME } from "./fixtures";

const CONTROL_CODE = `import { Label } from "@tallwatch/ui/primitives/label";

<div className="flex items-center gap-2">
  <Switch id="system" checked={showSystem} onCheckedChange={setShowSystem} />
  <Label htmlFor="system">System services</Label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id={monitor.id} />
  <Label htmlFor={monitor.id}>
    <span className="line-clamp-1">{monitor.name}</span>
  </Label>
</div>`;

const INPUT_CODE = `<div className="flex flex-col gap-2">
  <Label htmlFor="search">Search monitors</Label>
  <Input id="search" type="search" />
</div>`;

export default function LabelSpecimen() {
  return (
    <>
      <SpecimenSection title="Beside a control" note="A label wraps. Clamp it to one line when it holds a name people typed." code={CONTROL_CODE}>
        <div className="flex w-full max-w-xs flex-col gap-4">
          <div className="flex items-center gap-2">
            <Switch id="lb-system" defaultChecked />
            <Label htmlFor="lb-system">System services</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="lb-clamp" defaultChecked />
            <Label htmlFor="lb-clamp">
              <span className="line-clamp-1">{LONG_NAME}</span>
            </Label>
          </div>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Above an input" code={INPUT_CODE}>
        <div className="flex w-full max-w-xs flex-col gap-2">
          <Label htmlFor="lb-search">Search monitors</Label>
          <Input id="lb-search" type="search" />
        </div>
      </SpecimenSection>
    </>
  );
}
