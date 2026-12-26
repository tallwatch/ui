import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@tallwatch/ui/lib/cn"
import { ChevronRightIcon } from "@tallwatch/ui/icons"
import { buttonVariants } from "@tallwatch/ui/primitives/button"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex min-w-0 items-center gap-0.5 text-sm wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex min-w-0 items-center has-data-[slot=breadcrumb-link]:shrink-0", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(buttonVariants({ variant: "ghost", size: "sm" }), "min-w-0 font-normal text-muted-foreground", className),
        children: <span className="min-w-0 truncate">{children}</span>,
      },
      props
    ),
    render,
    state: {
      slot: "breadcrumb-link",
    },
  })
}

function BreadcrumbPage({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        "inline-flex h-8 min-w-0 items-center px-2.5 font-normal text-foreground",
        className
      )}
      {...props}
    >
      <span className="min-w-0 truncate">{children}</span>
    </span>
  )
}

function BreadcrumbSeparator({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("flex text-muted-foreground/60 [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100", className)}
      {...props}
    >
      <ChevronRightIcon />
    </li>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
}
