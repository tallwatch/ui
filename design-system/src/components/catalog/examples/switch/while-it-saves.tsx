"use client";

import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { useState } from "react";
import { toast } from "sonner";

// Stands in for your request. Turning off fails, turning on works.
const save = (on: boolean) =>
  new Promise<void>((resolve, reject) =>
    setTimeout(on ? resolve : reject, 1200),
  );

export default function AlertsSwitch() {
  const [alerts, setAlerts] = useState(true);
  const [saving, setSaving] = useState(false);

  const change = async (on: boolean) => {
    setAlerts(on);
    setSaving(true);
    try {
      await save(on);
    } catch {
      setAlerts(!on);
      toast.error("Couldn't change the alerts", {
        description: "Check your connection and try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Switch
        id="alerts"
        checked={alerts}
        disabled={saving}
        onCheckedChange={change}
      />
      <Label htmlFor="alerts">Alerts for Storefront</Label>
    </div>
  );
}
