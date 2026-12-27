"use client";

import { Badge } from "@tallwatch/ui/primitives/badge";
import Link from "next/link";

export default function OpenIncidents() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="font-medium">Checkout API</span>
      <Badge variant="down" render={<Link href="#open-incidents" />}>
        2 open incidents
      </Badge>
    </div>
  );
}
