"use client";

import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";

export default function OwnerSetting() {
  return (
    <div className="w-full max-w-lg">
      <SettingsGroup>
        <SettingsRow
          label="Weekly test alert"
          htmlFor="test-alert"
          description="One test message to each alert channel."
          disabledReason="Only owners can change this."
        >
          <Switch
            id="test-alert"
            defaultChecked
            disabled
          />
        </SettingsRow>
      </SettingsGroup>
    </div>
  );
}
