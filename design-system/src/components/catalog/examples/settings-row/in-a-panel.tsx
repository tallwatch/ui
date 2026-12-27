"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";
import { toast } from "sonner";

export default function WorkspaceSettings() {
  const [weekly, setWeekly] = useState(true);

  return (
    <Panel>
      <PanelHeader>
        <PanelHeading>
          <PanelTitle>Workspace</PanelTitle>
        </PanelHeading>
      </PanelHeader>
      <PanelContent padding="none">
        <SettingsGroup inset>
          <SettingsRow
            label="Weekly report"
            description="An email every Monday with uptime and incidents."
            htmlFor="weekly-report"
          >
            <Switch
              id="weekly-report"
              checked={weekly}
              onCheckedChange={setWeekly}
            />
          </SettingsRow>
          <SettingsRow
            label="Logo"
            description="Shown in the sidebar and on public status pages."
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast("Choose a PNG or SVG file")}
            >
              Upload logo
            </Button>
          </SettingsRow>
        </SettingsGroup>
      </PanelContent>
    </Panel>
  );
}
