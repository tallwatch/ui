"use client";

import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";

export default function EmailSettings() {
  const [report, setReport] = useState(true);
  const [news, setNews] = useState(false);

  return (
    <div className="w-full max-w-lg">
      <SettingsGroup>
        <SettingsRow
          label="Weekly report"
          htmlFor="report"
          description="Uptime and incidents, every Monday."
        >
          <Switch
            id="report"
            checked={report}
            onCheckedChange={setReport}
          />
        </SettingsRow>
        <SettingsRow
          label="Product news"
          htmlFor="news"
          description="New features, about once a month."
        >
          <Switch
            id="news"
            checked={news}
            onCheckedChange={setNews}
          />
        </SettingsRow>
      </SettingsGroup>
    </div>
  );
}
