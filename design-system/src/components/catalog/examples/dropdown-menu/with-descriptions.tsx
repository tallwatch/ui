"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItemDescription,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { useState } from "react";

const RULES = [
  { name: "Every failure", detail: "One failed check is enough." },
  { name: "Confirmed outages", detail: "Two regions have to agree." },
  { name: "Long outages", detail: "Needs the Team plan.", locked: true },
];

export default function AlertRule() {
  const [rule, setRule] = useState("Confirmed outages");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Alert on: {rule}
        <Icon icon={ChevronDown} data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={rule} onValueChange={setRule}>
          {RULES.map(({ name, detail, locked }) => (
            <DropdownMenuRadioItem key={name} value={name} disabled={locked}>
              {name}
              <DropdownMenuItemDescription>
                {detail}
              </DropdownMenuItemDescription>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
