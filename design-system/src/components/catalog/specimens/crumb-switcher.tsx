"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@tallwatch/ui/primitives/command";
import { Popover, PopoverContent, PopoverTrigger } from "@tallwatch/ui/primitives/popover";
import { useState } from "react";
import { MONITORS } from "./fixtures";

export const CRUMB_SWITCHER_CODE = `<Popover open={open} onOpenChange={setOpen}>
  <ButtonGroup variant="quiet">
    <Button variant="crumb" size="sm" aria-current="page" nativeButton={false} render={<Link href={href} />}>
      {monitor.name}
    </Button>
    <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Switch monitor" />}>
      <Icon icon={ChevronDown} />
    </PopoverTrigger>
  </ButtonGroup>
  <PopoverContent align="start" variant="flush">
    <Command>...</Command>
  </PopoverContent>
</Popover>`;

export function CrumbSwitcherDemo() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>(MONITORS[0]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <ButtonGroup variant="quiet">
        <Button variant="crumb" size="sm" aria-current="page">
          {current}
        </Button>
        <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Switch monitor" />}>
          <Icon icon={ChevronDown} />
        </PopoverTrigger>
      </ButtonGroup>
      <PopoverContent align="start" variant="flush">
        <Command>
          <CommandInput placeholder="Search monitors" />
          <CommandList>
            <CommandEmpty>No matches. Try a different search.</CommandEmpty>
            <CommandGroup>
              {MONITORS.map((name) => (
                <CommandItem
                  key={name}
                  value={name}
                  data-checked={name === current}
                  onSelect={() => {
                    setCurrent(name);
                    setOpen(false);
                  }}
                >
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
