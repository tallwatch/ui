"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { UsageMeter } from "@tallwatch/ui/primitives/usage-meter";
import Link from "next/link";
import { useState } from "react";

export default function PlanLimit() {
  const [used, setUsed] = useState(6);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <UsageMeter
        label="Free plan"
        value={used}
        max={10}
        unit="monitors"
        action={
          <Link href="#pro" className="font-medium text-primary">
            Upgrade to Pro
          </Link>
        }
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={used === 0}
          onClick={() => setUsed(used - 1)}
        >
          Remove one
        </Button>
        <Button size="sm" variant="outline" onClick={() => setUsed(used + 1)}>
          Add one
        </Button>
      </div>
    </div>
  );
}
