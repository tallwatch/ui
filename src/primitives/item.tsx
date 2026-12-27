"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@tallwatch/ui/lib/cn"

import { Separator } from "@tallwatch/ui/primitives/separator"

const InListContext = React.createContext(false)

const itemGroupVariants = cva("group/item-group flex w-full flex-col", {
  variants: {
    variant: {
      default:
        "gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 has-data-[slot=item-separator]:gap-0!",
      outline:
        "overflow-hidden rounded-xl border bg-card shadow-sm [&>[data-slot=item]:not(:first-child)]:border-t-border",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function ItemGroup({
  className,
  variant = "default",
  role = "list",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemGroupVariants>) {
  return (
    <InListContext value={role === "list"}>
      <div
        role={role}
        data-slot="item-group"
        data-variant={variant}
        className={cn(itemGroupVariants({ variant }), className)}
        {...props}
      />
    </InListContext>
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  // A list may only own list items, so its separators are hidden from screen readers.
  const inList = React.useContext(InListContext)
  return (
    <Separator
      data-slot="item-separator"
      aria-hidden={inList || undefined}
      orientation="horizontal"
      className={cn("my-2 in-data-[slot=item-group]:my-0", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex items-center w-full flex-wrap rounded-lg border text-sm group-data-[variant=outline]/item-group:rounded-none transition-colors duration-150 ease-out outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [a]:hover:bg-accent/50 [a]:active:bg-accent [button]:text-left [button]:hover:bg-accent/50 [button]:active:bg-accent",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border",
        muted: "border-transparent bg-accent/50",
      },
      size: {
        default: "gap-3.5 px-4 py-3.5",
        sm: "gap-2.5 px-3 py-2.5",
        xs: "gap-2 px-2.5 py-2",
        flush: "flex-nowrap gap-2.5 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants>) {
  const inList = React.useContext(InListContext)
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        role: inList && !render ? "listitem" : undefined,
        className: cn(itemVariants({ variant, size, className })),
      },
      props
    ),
    render,
    state: {
      slot: "item",
      variant,
      size,
    },
  })
}

function ItemMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-media"
      className={cn(
        "flex shrink-0 items-center justify-center gap-2 *:shrink-0 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({
  className,
  meta,
  children,
  ...props
}: React.ComponentProps<"div"> & { meta?: React.ReactNode }) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "w-fit max-w-full min-w-0 text-sm leading-snug font-medium underline-offset-4",
        meta == null
          ? "block truncate [&>svg]:ms-2 [&>svg]:inline-block [&>svg]:-translate-y-px"
          : "flex items-baseline gap-2",
        className
      )}
      {...props}
    >
      {meta == null ? (
        children
      ) : (
        <>
          <span className="min-w-0 truncate">{children}</span>
          <span
            data-slot="item-title-meta"
            className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground"
          >
            {meta}
          </span>
        </>
      )}
    </div>
  )
}

function ItemDescription({
  className,
  truncate = false,
  ...props
}: React.ComponentProps<"p"> & { truncate?: boolean }) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        truncate ? "truncate" : "line-clamp-2 text-pretty",
        "text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
}
