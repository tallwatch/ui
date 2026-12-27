"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@tallwatch/ui/primitives/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { useState } from "react";

const MONITORS = [
  { id: "m1", name: "Storefront", url: "harborandpine.example" },
  { id: "m2", name: "Checkout API", url: "pay.harborandpine.example" },
  { id: "m3", name: "Image CDN", url: "img.harborandpine.example" },
  {
    id: "m4",
    name: "Product search, with filters and spelling suggestions",
    url: "search.harborandpine.example",
  },
];

export default function MonitorPicker() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(MONITORS[0]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <span className="max-w-48 truncate">{picked.name}</span>
        <Icon icon={ChevronDown} data-icon="inline-end" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        variant="flush"
        aria-label="Pick a monitor"
      >
        <Command label="Search monitors">
          <CommandInput placeholder="Name or address" />
          <CommandList>
            <CommandEmpty>No monitor has that name or address.</CommandEmpty>
            <CommandGroup heading="Monitors">
              {MONITORS.map((monitor) => (
                <CommandItem
                  key={monitor.id}
                  value={monitor.id}
                  keywords={[monitor.name, monitor.url]}
                  data-checked={monitor === picked}
                  onSelect={() => {
                    setPicked(monitor);
                    setOpen(false);
                  }}
                >
                  <span className="truncate">{monitor.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
