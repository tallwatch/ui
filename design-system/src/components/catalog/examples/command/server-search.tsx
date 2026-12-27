"use client";

import { Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@tallwatch/ui/primitives/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { useEffect, useState } from "react";

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];

// Stands in for your API.
const findPeople = (query: string) =>
  PEOPLE.filter((name) => name.toLowerCase().includes(query.toLowerCase()));

export default function ServerSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<string[] | null>(null);
  const [assignee, setAssignee] = useState("");

  useEffect(() => {
    setFound(null);
    const timer = setTimeout(() => setFound(findPeople(query)), 600);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Icon icon={Search} data-icon="inline-start" />
        {assignee || "Assign to someone"}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        variant="flush"
        aria-label="Assign to someone"
      >
        <Command label="Search people" shouldFilter={false}>
          <CommandInput
            placeholder="Search people"
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>
              {found ? "Nobody has that name." : "Searching"}
            </CommandEmpty>
            {found?.map((name) => (
              <CommandItem
                key={name}
                value={name}
                data-checked={name === assignee}
                onSelect={() => {
                  setAssignee(name);
                  setOpen(false);
                }}
              >
                {name}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
        <span role="status" className="sr-only">
          {found ? `${found.length} found` : ""}
        </span>
      </PopoverContent>
    </Popover>
  );
}
