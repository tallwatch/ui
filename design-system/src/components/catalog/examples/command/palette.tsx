"use client";

import { Activity, Bell, Pause, Plus } from "@tallwatch/ui/icons";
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
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { useEffect, useState } from "react";

const PAGES = [
  { label: "Monitors", icon: Activity, keywords: ["uptime", "checks"] },
  { label: "Alert channels", icon: Bell, keywords: ["email", "Slack"] },
];
const ACTIONS = [
  { label: "New monitor", icon: Plus, shortcut: "N" },
  { label: "Pause all monitors", icon: Pause, shortcut: "P" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("Nothing yet");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Most apps use k. This page's own search has it.
      if (event.key !== "j" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen((current) => !current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const run = (label: string) => {
    setLast(label);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open the palette
      </Button>
      <p className="text-sm text-muted-foreground">Last picked: {last}</p>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Command palette"
        description="Go to a page or run an action"
      >
        <Command label="Search pages and actions">
          <CommandInput
            placeholder="Search pages and actions"
            onClose={() => setOpen(false)}
          />
          <CommandList>
            <CommandEmpty>No matches. Try a different search.</CommandEmpty>
            <CommandGroup heading="Pages">
              {PAGES.map(({ label, icon, keywords }) => (
                <CommandItem
                  key={label}
                  value={label}
                  keywords={[label, ...keywords]}
                  onSelect={run}
                >
                  <Icon icon={icon} />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Actions">
              {ACTIONS.map(({ label, icon, shortcut }) => (
                <CommandItem key={label} value={label} onSelect={run}>
                  <Icon icon={icon} />
                  {label}
                  <CommandShortcut>
                    <Kbd>{shortcut}</Kbd>
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <CommandFooter />
        </Command>
      </CommandDialog>
    </div>
  );
}
