"use client";

import { Label } from "@tallwatch/ui/primitives/label";
import { SettingsGroup, SettingsRow } from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";

const ROW_CODE = `<SettingsGroup>
  <SettingsRow label="Weekly report" htmlFor="weekly" description="A Monday summary of uptime and confirmed incidents.">
    <Switch id="weekly" aria-describedby="weekly-description" checked={enabled} onCheckedChange={setEnabled} />
  </SettingsRow>
</SettingsGroup>`;

export default function SwitchSpecimen() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Playground
        controls={{ disabled: [false, true] }}
        code={(props) => `import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";

<div className="flex items-center gap-3">
  <Switch id="weekly" checked={enabled} onCheckedChange={setEnabled}${props} />
  <Label htmlFor="weekly">Weekly report email</Label>
</div>`}
      >
        {(props) => (
          <div className="flex items-center gap-3">
            <Switch id="sw-weekly" checked={enabled} onCheckedChange={setEnabled} {...props} />
            <Label htmlFor="sw-weekly">Weekly report email</Label>
          </div>
        )}
      </Playground>
      <SpecimenSection title="In a settings row" note="Where most switches live: the row supplies the label and the description." code={ROW_CODE}>
        <div className="w-full max-w-lg">
          <SettingsGroup>
            <SettingsRow label="Weekly report" htmlFor="sw-row" description="A Monday summary of uptime and confirmed incidents.">
              <Switch id="sw-row" aria-describedby="sw-row-description" defaultChecked />
            </SettingsRow>
          </SettingsGroup>
        </div>
      </SpecimenSection>
    </>
  );
}
