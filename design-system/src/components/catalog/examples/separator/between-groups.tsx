"use client";

import { Separator } from "@tallwatch/ui/primitives/separator";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";

const PAGES = ["When a monitor goes down", "When it is back up"];

export default function AlertSettings() {
  const [weekly, setWeekly] = useState(true);
  const [alerts, setAlerts] = useState(PAGES);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      {PAGES.map((name) => (
        <label key={name} className="flex items-center justify-between">
          {name}
          <Switch
            checked={alerts.includes(name)}
            onCheckedChange={(on) =>
              setAlerts(
                on ? [...alerts, name] : alerts.filter((a) => a !== name),
              )
            }
          />
        </label>
      ))}
      <Separator />
      <label className="flex items-center justify-between">
        Weekly report
        <Switch checked={weekly} onCheckedChange={setWeekly} />
      </label>
    </div>
  );
}
