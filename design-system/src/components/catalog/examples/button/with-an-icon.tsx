"use client";

import { ChevronDown, Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { useState } from "react";
import { toast } from "sonner";

const RANGES = ["Last 24 hours", "Last 7 days", "Last 30 days"];

export default function MonitorActions() {
  const [range, setRange] = useState(RANGES[0]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          {range}
          <Icon icon={ChevronDown} data-icon="inline-end" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {RANGES.map((option) => (
            <DropdownMenuItem key={option} onClick={() => setRange(option)}>
              {option}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button onClick={() => toast("Your new monitor form opens here")}>
        <Icon icon={Plus} data-icon="inline-start" />
        New monitor
      </Button>
    </div>
  );
}
