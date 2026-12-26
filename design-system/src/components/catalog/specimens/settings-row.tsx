"use client";

import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import { Panel, PanelContent, PanelHeader, PanelHeading, PanelTitle } from "@tallwatch/ui/primitives/panel";
import { SettingsGroup, SettingsRow } from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const PANEL_CODE = `import { Panel, PanelContent, PanelHeader, PanelHeading, PanelTitle } from "@tallwatch/ui/primitives/panel";
import { SettingsGroup, SettingsRow } from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";

<Panel>
  <PanelHeader><PanelHeading><PanelTitle>Settings</PanelTitle></PanelHeading></PanelHeader>
  <PanelContent padding="none">
    <SettingsGroup inset>
      <SettingsRow label="Weekly report" description="A Monday summary of uptime and incidents." htmlFor="weekly-report">
        <Switch id="weekly-report" checked={weekly} onCheckedChange={setWeekly} aria-describedby="weekly-report-description" />
      </SettingsRow>
      <SettingsRow label="Delete workspace" disabledReason="Only owners can delete a workspace.">
        <Button variant="destructive" size="sm" disabled>Delete</Button>
      </SettingsRow>
    </SettingsGroup>
  </PanelContent>
</Panel>`;

const MEDIA_CODE = `<SettingsGroup>
  <SettingsRow media={<Avatar>...</Avatar>} label={<>Alex Morgan <Badge variant="secondary">Owner</Badge></>} description="alex@harborpine.example">
    <Button variant="outline" size="sm">Change</Button>
  </SettingsRow>
  <SettingsRow label="Workspace ID" description={org.id} />
</SettingsGroup>`;

export default function SettingsRowSpecimen() {
  const [weekly, setWeekly] = useState(true);
  return (
    <>
    <SpecimenSection title="In a panel"
      note="The lines between rows reach the edges of the panel, and the text keeps its space."
      align="stretch"
      code={PANEL_CODE}
    >
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>Settings</PanelTitle>
          </PanelHeading>
        </PanelHeader>
        <PanelContent padding="none">
          <SettingsGroup inset>
            <SettingsRow
              label="Weekly report"
              description="A Monday summary of each workspace you belong to: uptime and confirmed incidents."
              htmlFor="weekly-report"
            >
              <Switch
                id="weekly-report"
                checked={weekly}
                onCheckedChange={setWeekly}
                aria-describedby="weekly-report-description"
              />
            </SettingsRow>
            <SettingsRow label="Workspace logo" description="Sidebar and public status pages.">
              <Button variant="outline" size="sm">
                Upload
              </Button>
            </SettingsRow>
            <SettingsRow
              label="Delete workspace"
              description="Removes every monitor, incident, status page and member."
              disabledReason="Only owners can delete a workspace."
            >
              <Button variant="destructive" size="sm" disabled>Delete</Button>
            </SettingsRow>
          </SettingsGroup>
        </PanelContent>
      </Panel>
    </SpecimenSection>
    <SpecimenSection title="People and read-only values" note="A row can start with an avatar or an icon. A row with no control only shows a value." align="stretch" code={MEDIA_CODE}>
      <SettingsGroup>
        <SettingsRow
          media={<Avatar><AvatarFallback>Alex Morgan</AvatarFallback></Avatar>}
          label={<>Alex Morgan <Badge variant="secondary">Owner</Badge></>}
          description="alex@harborpine.example"
        >
          <Button variant="outline" size="sm">Change</Button>
        </SettingsRow>
        <SettingsRow label="Workspace ID" description="8c1f6d02-47be-4a39-9e15-d3b07a64f2c8" />
        <SettingsRow label="Payment method" description="Visa ending in 4242">
          <Button variant="outline" size="sm">Update</Button>
        </SettingsRow>
      </SettingsGroup>
    </SpecimenSection>
    </>
  );
}
