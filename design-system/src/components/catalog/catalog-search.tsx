"use client";

import { NavSearch } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@tallwatch/ui/primitives/command";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "@tallwatch/ui/primitives/sidebar";
import { useRouter } from "nextjs-toploader/app";
import { useEffect, useState, useSyncExternalStore } from "react";
import { GROUPS, PAGE_COUNT } from "./catalog-nav";

const noSubscribe = () => () => {};

// Mirrors the dashboard search bar + Mod+K palette; keep the two in step.
export function CatalogSearch() {
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const mod = useSyncExternalStore(
    noSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "\u2318" : "Ctrl"),
    () => null,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setOpen((prev) => !prev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onOpenChange = (next: boolean) => {
    if (!next) setQuery("");
    setOpen(next);
  };
  const jump = (href: string) => {
    onOpenChange(false);
    setOpenMobile(false);
    router.push(href);
  };

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        onClick={() => setOpen(true)}
        aria-label="Open search"
        tooltip={mod ? `Search (${mod} K)` : "Search"}
        variant="outline"
      >
        <Icon icon={NavSearch} tone="muted" contrast="flat" />
        <span className="group-data-[collapsible=icon]:hidden">Search</span>
        {mod ? (
          <span className="ms-auto flex group-data-[collapsible=icon]:hidden">
            <KbdGroup>
              <Kbd>{mod}</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </span>
        ) : null}
      </SidebarMenuButton>

      <CommandDialog open={open} onOpenChange={onOpenChange} title="Search" description="Find a page">
        <Command label="Search pages">
          <CommandInput
            placeholder={`Find in ${PAGE_COUNT} pages`}
            value={query}
            onValueChange={setQuery}
            onClose={() => onOpenChange(false)}
          />
          <CommandList>
            <CommandEmpty>No pages match. Try a different search.</CommandEmpty>
            {GROUPS.map((g) => (
              <CommandGroup key={g.label} heading={g.label}>
                {g.items.map((i) => (
                  <CommandItem key={i.href} value={i.name} onSelect={() => jump(i.href)}>
                    <span>{i.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
          <CommandFooter />
        </Command>
      </CommandDialog>
    </SidebarMenuItem>
  );
}
