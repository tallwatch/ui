"use client"

import * as React from "react"
import { Command as CommandPrimitive, defaultFilter } from "cmdk"
import { cn } from "@tallwatch/ui/lib/cn"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@tallwatch/ui/primitives/dialog"
import { Button } from "@tallwatch/ui/primitives/button"
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd"
import { ArrowDown, ArrowUp, CheckIcon, CornerDownLeft, SearchIcon, XIcon } from "@tallwatch/ui/icons"
import { Icon } from "@tallwatch/ui/icons/icon"

const byKeywords = (value: string, search: string, keywords?: string[]) =>
  defaultFilter(keywords?.length ? keywords.join(" ") : value, search)

function Command({ className, filter = byKeywords, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      filter={filter}
      className={cn(
        "flex size-full flex-col gap-1 rounded-xl bg-accent p-1 text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command palette",
  description = "Search for a command to run",
  children,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className="top-20 translate-y-0 rounded-xl p-0 data-open:animate-none data-closed:animate-none sm:max-w-xl **:data-[slot=command-list]:h-80 **:data-[slot=command-list]:max-h-[60svh]"
        showCloseButton={false}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  onClose,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & { onClose?: () => void }) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-10 shrink-0 items-center gap-2.5 rounded-lg bg-card px-3 shadow-xs ring-1 ring-border"
    >
      <Icon icon={SearchIcon} size="md" tone="muted" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      {onClose ? (
        <div className="-mr-1.5 flex sm:hidden">
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Close search" onClick={onClose}>
            <Icon icon={XIcon} size="md" tone="muted" />
          </Button>
        </div>
      ) : null}
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain rounded-lg bg-card p-1 shadow-xs ring-1 ring-border outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "**:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:pt-2 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/command-item flex min-h-8 cursor-default items-center gap-2.5 rounded-sm px-2 py-1.5 text-sm text-foreground outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[svg]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto hidden group-data-[checked=true]/command-item:block" />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ml-auto shrink-0 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function CommandFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      className={cn(
        "hidden h-8 items-center gap-4 px-2.5 text-xs text-muted-foreground sm:flex",
        className
      )}
      {...props}
    >
      <KbdGroup className="mr-auto">
        <Kbd>Esc</Kbd>
        Close
      </KbdGroup>
      <KbdGroup>
        <Kbd aria-label="Up">
          <Icon icon={ArrowUp} size="xs" />
        </Kbd>
        <Kbd aria-label="Down">
          <Icon icon={ArrowDown} size="xs" />
        </Kbd>
        Navigate
      </KbdGroup>
      <KbdGroup>
        <Kbd aria-label="Return">
          <Icon icon={CornerDownLeft} size="xs" />
        </Kbd>
        Select
      </KbdGroup>
    </div>
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandItem,
  CommandShortcut,
}
