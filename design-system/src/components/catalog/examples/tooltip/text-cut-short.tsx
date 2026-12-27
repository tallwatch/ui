"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";

const NAME =
  "Checkout API behind the Frankfurt load balancer, with gift cards";

export default function MonitorName() {
  return (
    <div className="w-full max-w-64">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" width="full" />}>
          <span className="truncate">{NAME}</span>
        </TooltipTrigger>
        <TooltipContent>{NAME}</TooltipContent>
      </Tooltip>
    </div>
  );
}
