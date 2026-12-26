"use client";

import { Check, House, LayoutDashboard } from "@tallwatch/ui/icons";
import { Icon, type IconRef } from "@tallwatch/ui/icons/icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem } from "@tallwatch/ui/primitives/sidebar";
import Link from "next/link";
import { type CatalogEntry, COMPONENTS, FOUNDATION_PAGES } from "./registry";

type NavItem = { href: string; name: string };
export type NavGroup = { label: string; icon: IconRef; items: NavItem[] };

const item = (entry: CatalogEntry): NavItem => ({
  href: `/${entry.slug}`,
  name: entry.name,
});

// No categories: the overview and foundations to start, then every component A to Z.
// The icon stands for the group in the collapsed rail.
export const GROUPS: NavGroup[] = [
  {
    label: "Start here",
    icon: House,
    items: [{ href: "/", name: "Overview" }, ...FOUNDATION_PAGES.map(item)],
  },
  { label: "Components", icon: LayoutDashboard, items: COMPONENTS.map(item) },
];

export const PAGE_COUNT = GROUPS.reduce((n, g) => n + g.items.length, 0);

/** Collapsed rail: one button per group that flies its pages out to the side. */
export function GroupFlyout({ group, pathname }: { group: NavGroup; pathname: string }) {
  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <SidebarMenuButton
              isActive={group.items.some((i) => i.href === pathname)}
              aria-label={group.label}
            />
          }
        >
          <Icon icon={group.icon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" sideOffset={10}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
            {group.items.map((i) => (
              <DropdownMenuItem key={i.href} render={<Link href={i.href} />}>
                <span className="min-w-0 flex-1 truncate">{i.name}</span>
                {i.href === pathname ? <Icon icon={Check} /> : null}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}
