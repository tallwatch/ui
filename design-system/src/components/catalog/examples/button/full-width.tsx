"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";

const MONITORS = [
  "Storefront",
  "Checkout API behind the Frankfurt load balancer, with gift cards",
];

export default function PickMonitor() {
  const [picked, setPicked] = useState(MONITORS[0]);

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {MONITORS.map((name) => (
        <Button
          key={name}
          variant="outline"
          width="full"
          aria-pressed={name === picked}
          onClick={() => setPicked(name)}
        >
          <span className="truncate">{name}</span>
        </Button>
      ))}
    </div>
  );
}
