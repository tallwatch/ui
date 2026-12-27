"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";

export default function NotAvailable() {
  return (
    <SettingsGroup>
      <SettingsRow
        label="Remove branding"
        description="Hides the line at the bottom of your status page."
        disabledReason="Available on the Pro plan."
        htmlFor="remove-branding"
      >
        <Switch
          id="remove-branding"
          disabled
        />
      </SettingsRow>
      <SettingsRow
        label="Delete workspace"
        description="Removes every monitor, incident and status page."
        disabledReason="Only owners can delete a workspace."
      >
        <Button variant="destructive" size="sm" disabled>
          Delete
        </Button>
      </SettingsRow>
    </SettingsGroup>
  );
}
