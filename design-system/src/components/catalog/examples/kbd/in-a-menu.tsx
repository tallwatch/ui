"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { toast } from "sonner";

export default function MonitorMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Storefront
        <Icon icon={ChevronDown} data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => toast("Check started")}>
          Run check
          <Kbd>R</Kbd>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast("Storefront paused")}>
          Pause
          <Kbd>P</Kbd>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
