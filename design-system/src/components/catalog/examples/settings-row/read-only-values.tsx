"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";

const WORKSPACE_ID = "8c1f6d02-47be-4a39-9e15-d3b07a64f2c8";

export default function WorkspaceDetails() {
  return (
    <SettingsGroup>
      <SettingsRow
        label="Workspace ID"
        description={<span className="break-all">{WORKSPACE_ID}</span>}
      >
        <CopyButton value={WORKSPACE_ID} aria-label="Copy workspace ID" />
      </SettingsRow>
      <SettingsRow label="Created" description="March 4, 2026" />
    </SettingsGroup>
  );
}
