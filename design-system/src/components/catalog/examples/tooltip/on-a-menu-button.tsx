"use client";

import { Bell } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip";
import { toast } from "sonner";

const LENGTHS = ["1 hour", "8 hours", "1 day"];

export default function SnoozeMenu() {
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Snooze alerts"
                />
              }
            />
          }
        >
          <Icon icon={Bell} />
        </TooltipTrigger>
        <TooltipContent>Snooze alerts</TooltipContent>
      </Tooltip>
      <DropdownMenuContent>
        {LENGTHS.map((length) => (
          <DropdownMenuItem
            key={length}
            onClick={() => toast.success(`Snoozed for ${length}`)}
          >
            {length}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
