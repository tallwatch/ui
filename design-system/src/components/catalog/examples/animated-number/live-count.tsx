"use client";

import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";
import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";

const READINGS = [128, 131, 97, 1204];

export default function OrdersWaiting() {
  const [reading, setReading] = useState(0);

  return (
    <div className="flex items-center gap-6 text-sm">
      <span>
        <span className="font-semibold">
          <AnimatedNumber value={READINGS[reading]} />
        </span>{" "}
        orders waiting
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setReading((reading + 1) % READINGS.length)}
      >
        Next reading
      </Button>
    </div>
  );
}
