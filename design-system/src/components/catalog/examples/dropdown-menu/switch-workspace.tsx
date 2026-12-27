"use client";

import { ChevronsUpDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { useState } from "react";

const WORKSPACES = [
  "Harbor & Pine",
  "Harbor & Pine staging, shared with the warehouse team",
  "Priya's projects",
];

export default function SwitchWorkspace() {
  const [workspace, setWorkspace] = useState("Harbor & Pine");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <span className="max-w-48 truncate">{workspace}</span>
        <Icon icon={ChevronsUpDown} data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent size="lg">
        <DropdownMenuRadioGroup
          value={workspace}
          onValueChange={setWorkspace}
        >
          {WORKSPACES.map((name) => (
            <DropdownMenuRadioItem key={name} value={name} closeOnClick>
              <Avatar size="sm">
                <AvatarFallback kind="org">{name}</AvatarFallback>
              </Avatar>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
