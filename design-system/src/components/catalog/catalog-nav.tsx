"use client";

import { Check, Code, House, Layers, LayoutDashboard } from "@tallwatch/ui/icons";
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
import { GET_STARTED } from "./get-started/pages";
import { COMPONENTS, FOUNDATION_PAGES, type Page } from "./registry";
import { HOOK_PAGES } from "./registry-hooks";

type NavItem = { href: string; name: string };
export type NavGroup = { label: string; icon: IconRef; items: NavItem[] };

const item = (page: Page): NavItem => ({ href: `/${page.slug}`, name: page.name });

// Get started, the foundations, then every component and hook A to Z, with no categories.
// The icon stands for the group in the collapsed rail.
export const GROUPS: NavGroup[] = [
  { label: "Get started", icon: House, items: [{ href: "/", name: "Overview" }, ...GET_STARTED.map(item)] },
  { label: "Foundations", icon: Layers, items: FOUNDATION_PAGES.map(item) },
  { label: "Components", icon: LayoutDashboard, items: COMPONENTS.map(item) },
  { label: "Hooks", icon: Code, items: HOOK_PAGES.map(item) },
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
