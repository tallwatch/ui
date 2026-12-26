"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import type * as React from "react"
import { Check } from "@tallwatch/ui/icons"
import { Icon } from "@tallwatch/ui/icons/icon"
import { cn } from "@tallwatch/ui/lib/cn"

const LAYOUT = {
  stack: "grid w-full gap-2.5",
  wrap: "flex flex-wrap gap-2.5",
  columns: "grid w-full grid-cols-2 gap-2",
} as const

function RadioGroup({
  className,
  layout = "stack",
  ...props
}: RadioGroupPrimitive.Props & { layout?: keyof typeof LAYOUT }) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn(LAYOUT[layout], className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  variant = "default",
  swatch,
  ...props
}: RadioPrimitive.Root.Props & {
  variant?: "default" | "swatch"
  swatch?: string
}) {
  if (variant === "swatch") {
    return (
      <RadioPrimitive.Root
        data-slot="radio-group-item"
        data-variant="swatch"
        style={{ "--swatch": swatch } as React.CSSProperties}
        className={cn(
          "relative grid size-8 shrink-0 place-items-center rounded-full bg-(--swatch) shadow-xs outline-none ring-offset-2 ring-offset-card transition-shadow duration-120 ease-out focus-visible:ring-2 focus-visible:ring-ring data-checked:ring-2 data-checked:ring-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        <RadioPrimitive.Indicator className="text-primary-foreground transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0 motion-reduce:transition-none">
          <Icon icon={Check} size="sm" contrast="flat" />
        </RadioPrimitive.Indicator>
      </RadioPrimitive.Root>
    )
  }
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border border-foreground/25 bg-popover shadow-xs transition-[background-color,border-color,box-shadow] duration-120 ease-out outline-none motion-reduce:transition-none not-data-disabled:not-data-checked:hover:border-foreground/40 not-data-disabled:not-data-checked:hover:bg-accent dark:border-foreground/22 dark:not-data-disabled:not-data-checked:hover:border-foreground/35 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-foreground/25 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center transition-[opacity,transform] duration-150 ease-out data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0 motion-reduce:transition-none"
      >
        <span className="size-1.5 rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
