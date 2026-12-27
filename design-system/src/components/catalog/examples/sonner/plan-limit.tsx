"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";
import { toast } from "sonner";

const LIMITS = { Free: 2, Pro: 50 };

export default function PlanLimit() {
  const [plan, setPlan] = useState<keyof typeof LIMITS>("Free");
  const [monitors, setMonitors] = useState(2);

  function add() {
    if (monitors < LIMITS[plan]) {
      setMonitors(monitors + 1);
      toast.success("Monitor added");
      return;
    }
    toast.warning(`The ${plan} plan has ${LIMITS[plan]} monitors`, {
      id: "monitor-limit",
      duration: 10_000,
      cancel: { label: "Dismiss", onClick: () => {} },
      action: { label: "Upgrade", onClick: () => setPlan("Pro") },
    });
  }

  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="tabular-nums">
        {monitors} of {LIMITS[plan]} monitors on {plan}
      </span>
      <Button variant="outline" size="sm" onClick={add}>
        Add monitor
      </Button>
    </div>
  );
}
