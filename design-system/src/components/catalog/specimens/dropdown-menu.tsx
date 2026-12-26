"use client";

import { ChevronDown, Keyboard, Pause, Pencil, Sun, Trash2 } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuItemDescription,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import type { ReactNode } from "react";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME, MONITORS } from "./fixtures";

const PAGES = ["Status", "Incidents", "Maintenance"];
const WORKSPACES = ["Harbor & Pine", "Harbor & Pine staging", "Priya's projects"];
const MANY = [
  LONG_NAME,
  ...MONITORS,
  ...["Product page", "Gift cards", "Back office", "Returns portal", "Size guide", "Journal", "Partner API"],
  ...["Sign-in service", "Shipping rates", "Orders database", "Session cache", "Mail relay", "Website DNS"],
];

const ACTIONS_CODE = `import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    Actions
    <Icon icon={ChevronDown} data-icon="inline-end" />
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onClick={edit}><Icon icon={Pencil} />Edit</DropdownMenuItem>
    <DropdownMenuItem onClick={pause}><Icon icon={Pause} />Pause</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive" onClick={askToDelete}><Icon icon={Trash2} />Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`;

const SHORTCUT_CODE = `<DropdownMenuContent>
  <DropdownMenuItem onClick={showShortcuts}>
    <Icon icon={Keyboard} />Keyboard shortcuts<Kbd>?</Kbd>
  </DropdownMenuItem>
  <DropdownMenuSub>
    <DropdownMenuSubTrigger><Icon icon={Sun} />Theme</DropdownMenuSubTrigger>
    <DropdownMenuSubContent>{/* System, Light and Dark as radio items */}</DropdownMenuSubContent>
  </DropdownMenuSub>
</DropdownMenuContent>`;

const VIEW_CODE = `<DropdownMenuContent align="start">
  <DropdownMenuGroup>
    <DropdownMenuLabel>Columns</DropdownMenuLabel>
    <DropdownMenuCheckboxItem checked disabled>Name</DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem checked={uptime} onCheckedChange={setUptime}>Uptime</DropdownMenuCheckboxItem>
  </DropdownMenuGroup>
  <DropdownMenuSeparator />
  <DropdownMenuGroup>
    <DropdownMenuLabel>Sort by</DropdownMenuLabel>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuRadioItem value="status">Status</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuGroup>
</DropdownMenuContent>`;

const DESCRIPTION_CODE = `<DropdownMenuRadioItem value="draft">
  Draft for review
  <DropdownMenuItemDescription>A person publishes it from the incident.</DropdownMenuItemDescription>
</DropdownMenuRadioItem>`;

const CURRENT_CODE = `<DropdownMenuItem render={<Link href={page.href} />} aria-current={page.href === pathname ? "page" : undefined}>
  {page.label}
</DropdownMenuItem>

<DropdownMenuContent size="lg">
  <DropdownMenuRadioGroup value={workspace.id} onValueChange={switchTo}>
    <DropdownMenuRadioItem value={workspace.id} closeOnClick>
      <Avatar size="sm"><AvatarFallback kind="org">{workspace.name}</AvatarFallback></Avatar>
      {workspace.name}
    </DropdownMenuRadioItem>
  </DropdownMenuRadioGroup>
</DropdownMenuContent>`;

const LONG_CODE = `<DropdownMenuContent capHeight>
  {monitors.map((monitor) => (
    <DropdownMenuItem key={monitor.id}>{monitor.name}</DropdownMenuItem>
  ))}
</DropdownMenuContent>`;

function Menu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {label}
        <Icon icon={ChevronDown} data-icon="inline-end" />
      </DropdownMenuTrigger>
      {children}
    </DropdownMenu>
  );
}

export default function DropdownMenuSpecimen() {
  return (
    <>
      <SpecimenSection title="Actions" note="The destructive item comes last, after a line." code={ACTIONS_CODE}>
        <Menu label="Actions">
          <DropdownMenuContent>
            <DropdownMenuItem><Icon icon={Pencil} />Edit</DropdownMenuItem>
            <DropdownMenuItem><Icon icon={Pause} />Pause</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive"><Icon icon={Trash2} />Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </Menu>
      </SpecimenSection>
      <SpecimenSection title="Shortcuts and a submenu" note="Shortcuts line up on the right, and hide on touch screens." code={SHORTCUT_CODE}>
        <Menu label="Account">
          <DropdownMenuContent>
            <DropdownMenuItem><Icon icon={Keyboard} />Keyboard shortcuts<Kbd>?</Kbd></DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger><Icon icon={Sun} />Theme</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup defaultValue="system">
                  <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </Menu>
      </SpecimenSection>
      <SpecimenSection title="View options" note="The menu stays open while people tick boxes. A disabled one still shows its value." code={VIEW_CODE}>
        <Menu label="View">
          <DropdownMenuContent align="start">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Columns</DropdownMenuLabel>
              <DropdownMenuCheckboxItem defaultChecked disabled>Name</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem defaultChecked>Uptime</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Regions</DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioGroup defaultValue="status">
                <DropdownMenuRadioItem value="status">Status</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </Menu>
      </SpecimenSection>
      <SpecimenSection title="Second line" note="Says what a choice does, when its name is not enough." code={DESCRIPTION_CODE}>
        <Menu label="When an incident opens">
          <DropdownMenuContent>
            <DropdownMenuRadioGroup defaultValue="draft">
              <DropdownMenuRadioItem value="draft">
                Draft for review
                <DropdownMenuItemDescription>A person publishes it from the incident.</DropdownMenuItemDescription>
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="status_only">
                Status only
                <DropdownMenuItemDescription>Never posts. Only component status changes.</DropdownMenuItemDescription>
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </Menu>
      </SpecimenSection>
      <SpecimenSection title="The current one" note="The current page is tinted. The current workspace has a check, and the large size makes room for its picture." code={CURRENT_CODE}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Menu label="Pages">
            <DropdownMenuContent>
              {PAGES.map((page) => (
                <DropdownMenuItem key={page} aria-current={page === "Incidents" ? "page" : undefined}>{page}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </Menu>
          <Menu label="Workspace">
            <DropdownMenuContent size="lg">
              <DropdownMenuRadioGroup defaultValue={WORKSPACES[0]}>
                {WORKSPACES.map((name) => (
                  <DropdownMenuRadioItem key={name} value={name} closeOnClick>
                    <Avatar size="sm"><AvatarFallback kind="org">{name}</AvatarFallback></Avatar>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </Menu>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Long list" note="Cap the height and the list scrolls. Long names wrap." code={LONG_CODE}>
        <Menu label="Add a monitor">
          <DropdownMenuContent capHeight>
            {MANY.map((name) => <DropdownMenuItem key={name}>{name}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </Menu>
      </SpecimenSection>
    </>
  );
}
