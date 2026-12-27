"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";
import { Playground } from "../playground";

const CONTROLS = {
  side: ["top", "right", "bottom", "left"],
  align: ["center", "start", "end"],
} as const;

const code = (props: string) => `import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";

<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />}>
    99.98%
  </TooltipTrigger>
  <TooltipContent${props}>Uptime over 30 days</TooltipContent>
</Tooltip>`;

export default function TooltipPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ side: "top", align: "center" }} code={code}>
      {(props) => (
        // Held open here, so each side and alignment can be compared.
        <Tooltip open>
          <TooltipTrigger render={<Button variant="outline" />}>99.98%</TooltipTrigger>
          <TooltipContent {...props}>Uptime over 30 days</TooltipContent>
        </Tooltip>
      )}
    </Playground>
  );
}
