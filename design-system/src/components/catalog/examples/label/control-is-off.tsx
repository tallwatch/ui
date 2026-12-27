"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";

export default function ControlIsOff() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="email-subscribers" disabled />
      <Label htmlFor="email-subscribers">
        Email subscribers (publish the page first)
      </Label>
    </div>
  );
}
