"use client";

import { Plus, Sun } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@tallwatch/ui/primitives/command";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME, MONITORS } from "./fixtures";

// One inline list per page: cmdk scrolls the page to the first row of every list on load.
const ROWS = [MONITORS[0], MONITORS[1], LONG_NAME];

const ROWS_CODE = `import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut,
} from "@tallwatch/ui/primitives/command";

<Command>
  <CommandInput placeholder="Search monitors" />
  <CommandList>
    <CommandEmpty>No matches. Try a different search.</CommandEmpty>
    <CommandGroup heading="Monitors">
      {monitors.map((name) => (
        <CommandItem key={name} value={name} data-checked={name === selected} onSelect={() => setSelected(name)}>
          <span className="truncate">{name}</span>
        </CommandItem>
      ))}
    </CommandGroup>
    <CommandGroup heading="Actions">
      <CommandItem onSelect={create}>
        <Icon icon={Plus} />
        New monitor
      </CommandItem>
      <CommandItem onSelect={toggleTheme}>
        <Icon icon={Sun} />
        Toggle theme
        <CommandShortcut><Kbd>D</Kbd></CommandShortcut>
      </CommandItem>
      <CommandItem disabled>New status page</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`;

const PALETTE_CODE = `<CommandDialog open={open} onOpenChange={setOpen} title="Search Tallwatch" description="Jump to a monitor">
  <Command>
    <CommandInput placeholder="Type a command or search" onClose={() => setOpen(false)} />
    <CommandList>{/* the groups and items */}</CommandList>
    <CommandFooter />
  </Command>
</CommandDialog>`;

export default function CommandSpecimen() {
  const [selected, setSelected] = useState<string>(MONITORS[1]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <SpecimenSection title="List" note="Type a word that matches nothing to see the empty message." code={ROWS_CODE}>
        <div className="w-full max-w-sm">
          <Command>
            <CommandInput placeholder="Search monitors" />
            <CommandList>
              <CommandEmpty>No matches. Try a different search.</CommandEmpty>
              <CommandGroup heading="Monitors">
                {ROWS.map((name) => (
                  <CommandItem key={name} value={name} data-checked={name === selected} onSelect={() => setSelected(name)}>
                    <span className="truncate">{name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Actions">
                <CommandItem>
                  <Icon icon={Plus} />
                  New monitor
                </CommandItem>
                <CommandItem>
                  <Icon icon={Sun} />
                  Toggle theme
                  <CommandShortcut>
                    <Kbd>D</Kbd>
                  </CommandShortcut>
                </CommandItem>
                <CommandItem disabled>New status page</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Palette" note="The same list in a dialog, with the keys to use along the bottom on wide screens." code={PALETTE_CODE}>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen} title="Search Tallwatch" description="Jump to a monitor">
          <Command>
            <CommandInput placeholder="Type a command or search" onClose={() => setOpen(false)} />
            <CommandList>
              <CommandEmpty>No matches. Try a different search.</CommandEmpty>
              <CommandGroup heading="Monitors">
                {MONITORS.map((name) => (
                  <CommandItem key={name} onSelect={() => setOpen(false)}>
                    {name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
            <CommandFooter />
          </Command>
        </CommandDialog>
      </SpecimenSection>
    </>
  );
}
