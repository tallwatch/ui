"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { useState } from "react";

const MONITORS = ["Storefront", "Checkout API", "Product search"];

export default function MonitorCrumb() {
  const [current, setCurrent] = useState(MONITORS[0]);

  return (
    <ButtonGroup variant="quiet" aria-label="Current monitor">
      <Button variant="crumb" size="sm" aria-current="page">
        {current}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Switch monitor"
            />
          }
        >
          <Icon icon={ChevronDown} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {MONITORS.map((name) => (
            <DropdownMenuItem key={name} onClick={() => setCurrent(name)}>
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
