"use client";

import { Pause, Play } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";
import { useState } from "react";

export default function PauseMonitor() {
  const [paused, setPaused] = useState(false);
  const action = paused ? "Resume Storefront" : "Pause Storefront";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label={action}
            onClick={() => setPaused(!paused)}
          />
        }
      >
        <Icon icon={paused ? Play : Pause} />
      </TooltipTrigger>
      <TooltipContent>{action}</TooltipContent>
    </Tooltip>
  );
}
