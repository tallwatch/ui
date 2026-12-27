"use client";

import { ExternalLink, Moon, PanelLeft, Sun } from "@tallwatch/ui/icons";
import { AppIcon } from "@tallwatch/ui/icons/app-icon";
import { GitHub } from "@tallwatch/ui/icons/github-icon";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge } from "@tallwatch/ui/primitives/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@tallwatch/ui/primitives/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { GROUPS, GroupFlyout } from "./catalog-nav";
import { CatalogSearch } from "./catalog-search";

export function CatalogBrand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 rounded-md outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <AppIcon size="md" tone="foreground" />
      <span className="text-base font-semibold text-foreground">Tallwatch</span>
      <Badge variant="outline">UI</Badge>
    </Link>
  );
}

export function CatalogSidebar() {
  const pathname = usePathname();
  const { state, isMobile, setOpen, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;

  return (
    <Sidebar position="sticky">
      <SidebarHeader>
        {collapsed ? (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Expand sidebar"
                onClick={() => setOpen(true)}
              >
                <Icon icon={PanelLeft} />
                <span>Expand sidebar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <CatalogSearch />
          </SidebarMenu>
        ) : (
          <>
            <div className="flex h-8 items-center justify-between gap-2 ps-2">
              <CatalogBrand />
              {isMobile ? null : <SidebarTrigger />}
            </div>
            <SidebarMenu>
              <CatalogSearch />
            </SidebarMenu>
          </>
        )}
      </SidebarHeader>

      <SidebarContent>
        {collapsed ? (
          <SidebarGroup>
            <SidebarMenu>
              {GROUPS.map((g) => (
                <GroupFlyout key={g.label} group={g} pathname={pathname} />
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ) : (
          GROUPS.map((g) => (
            <SidebarGroup key={g.label}>
              <SidebarGroupLabel>{g.label}</SidebarGroupLabel>
              <SidebarMenu>
                {g.items.map((i) => {
                  const current = i.href === pathname;
                  return (
                    <SidebarMenuItem key={i.href}>
                      <SidebarMenuButton
                        isActive={current}
                        render={
                          <Link
                            href={i.href}
                            aria-current={current ? "page" : undefined}
                            onClick={() => setOpenMobile(false)}
                          />
                        }
                      >
                        <span>{i.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))
        )}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="GitHub" render={<a href="https://github.com/tallwatch/ui" />}>
              <GitHub />
              <span>GitHub</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Open Tallwatch"
              render={<a href="https://app.tallwatch.com" />}
            >
              <Icon icon={ExternalLink} />
              <span>Open Tallwatch</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <ThemeToggle />
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        {/* Both icons render; CSS shows one, so server and client markup match. */}
        <span className="flex dark:hidden">
          <Icon icon={Moon} />
        </span>
        <span className="hidden dark:flex">
          <Icon icon={Sun} />
        </span>
        <span>Toggle theme</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
