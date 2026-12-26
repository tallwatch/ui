"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@tallwatch/ui/lib/cn"

import { Button } from "@tallwatch/ui/primitives/button"
import { XIcon } from "@tallwatch/ui/icons"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  )
}

const sheetContentVariants = cva(
  "fixed inset-y-0 z-50 flex h-full flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition-[opacity,translate] duration-300 ease-out data-ending-style:duration-180 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:translate-none data-[side=left]:left-0 data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:sm:max-w-sm data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:right-0 data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:sm:max-w-sm data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem]",
  {
    variants: {
      variant: {
        default: "",
        detail:
          "border-none data-[side=left]:w-full data-[side=left]:rounded-r-3xl data-[side=left]:sm:max-w-lg data-[side=right]:w-full data-[side=right]:rounded-l-3xl data-[side=right]:sm:max-w-lg",
        wide: "gap-0 border-none **:data-[slot=sheet-title]:pr-8 sm:*:data-[slot=sheet-header]:px-6 data-[side=left]:w-full data-[side=left]:sm:w-11/12 data-[side=left]:sm:max-w-4xl data-[side=left]:sm:rounded-r-3xl data-[side=right]:w-full data-[side=right]:sm:w-11/12 data-[side=right]:sm:max-w-4xl data-[side=right]:sm:rounded-l-3xl",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function SheetContent({
  className,
  children,
  side = "right",
  variant = "default",
  showCloseButton = true,
  container,
  ...props
}: SheetPrimitive.Popup.Props &
  Pick<SheetPrimitive.Portal.Props, "container"> &
  VariantProps<typeof sheetContentVariants> & {
    side?: "right" | "left"
    showCloseButton?: boolean
  }) {
  return (
    <SheetPortal container={container}>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        data-variant={variant}
        className={cn(sheetContentVariants({ variant }), className)}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-4 right-4"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

const sheetHeaderVariants = cva("flex gap-1.5 p-4", {
  variants: {
    layout: {
      stack: "flex-col",
      row: "flex-row items-center justify-between",
    },
    divided: { true: "border-b", false: "" },
  },
  defaultVariants: { layout: "stack", divided: false },
})

function SheetHeader({
  className,
  layout = "stack",
  divided = false,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof sheetHeaderVariants>) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(sheetHeaderVariants({ layout, divided }), className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-base leading-snug font-semibold text-balance text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
}
