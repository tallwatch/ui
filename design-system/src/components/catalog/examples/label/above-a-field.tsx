"use client";

import { Input } from "@tallwatch/ui/primitives/input";
import { Label } from "@tallwatch/ui/primitives/label";

export default function FindMonitor() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="find-monitor">Find a monitor</Label>
      <Input id="find-monitor" type="search" placeholder="Checkout API" />
    </div>
  );
}
