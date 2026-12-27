"use client";

import { Download, PanelLeft, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";

const TOOLS = [
  { icon: PanelLeft, label: "Toggle sidebar", keys: ["Ctrl", "B"] },
  { icon: Download, label: "Export checks", keys: [] },
  { icon: Settings, label: "Monitor settings", keys: [] },
];

export default function MonitorTools() {
  return (
    <TooltipProvider>
      <div className="flex gap-1">
        {TOOLS.map(({ icon, label, keys }) => (
          <Tooltip key={label}>
            <TooltipTrigger
              render={
                <Button variant="ghost" size="icon" aria-label={label} />
              }
            >
              <Icon icon={icon} />
            </TooltipTrigger>
            <TooltipContent>
              {label}
              {keys.length > 0 ? (
                <KbdGroup>
                  {keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
              ) : null}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
