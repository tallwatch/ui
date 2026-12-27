"use client";

import { ChevronDown, Layers, RefreshCw } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { useState } from "react";

const GROUPS = ["Shop", "Payments", "Internal tools"];

export default function MonitorMenu() {
  const [group, setGroup] = useState("Shop");
  const [checks, setChecks] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Storefront
          <Icon icon={ChevronDown} data-icon="inline-end" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setChecks(checks + 1)}>
            <Icon icon={RefreshCw} />
            Check now
            <Kbd>R</Kbd>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon icon={Layers} />
              Move to group
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={group} onValueChange={setGroup}>
                {GROUPS.map((name) => (
                  <DropdownMenuRadioItem key={name} value={name} closeOnClick>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-sm text-muted-foreground">
        In {group}. Checked by hand: {checks}.
      </p>
    </div>
  );
}
