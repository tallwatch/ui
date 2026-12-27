"use client";

import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export default function PauseMonitor() {
  const [state, setState] = useState<"up" | "paused">("up");
  const [saving, setSaving] = useState(false);

  async function toggle() {
    setSaving(true);
    await wait(1500);
    setState(state === "up" ? "paused" : "up");
    setSaving(false);
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="font-medium">Storefront</span>
      <Badge variant={state} loading={saving}>
        {STATE_LABEL[state]}
      </Badge>
      <Button variant="outline" size="sm" disabled={saving} onClick={toggle}>
        {state === "up" ? "Pause" : "Resume"}
      </Button>
    </div>
  );
}
