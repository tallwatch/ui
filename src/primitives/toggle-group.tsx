"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cn } from "@tallwatch/ui/lib/cn"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tallwatch/ui/primitives/tooltip"

type SegmentedOption<V extends string> = {
  value: V
  label: React.ReactNode
  /** How many items the segment holds, after its label: "Problems 4". */
  count?: number
  disabledReason?: string
}

function SegmentedControl<V extends string>({
  options,
  value,
  onValueChange,
  size = "default",
  fit = false,
  className,
  ...props
}: Omit<ToggleGroupPrimitive.Props, "value" | "onValueChange" | "multiple"> & {
  options: readonly SegmentedOption<V>[]
  value: V
  onValueChange: (next: V) => void
  size?: "sm" | "default"
  fit?: boolean
}) {
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  )
  return (
    <ToggleGroupPrimitive
      data-slot="segmented-control"
      data-size={size}
      data-fit={fit || undefined}
      value={[value]}
      onValueChange={(next) => {
        const picked = options.find((o) => o.value === next[0])
        if (picked) onValueChange(picked.value)
      }}
      style={
        {
          "--segments": options.length,
          "--index": index,
        } as React.CSSProperties
      }
      className={cn(
        "group/segmented relative isolate inline-grid w-fit auto-cols-fr grid-flow-col rounded-[9px] bg-muted p-[3px] inset-shadow-xs data-fit:auto-cols-auto",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="segmented-control-thumb"
        className="absolute inset-y-[3px] left-[3px] -z-10 w-[calc((100%-6px)/var(--segments))] translate-x-[calc(var(--index)*100%)] rounded-md bg-primary bg-linear-to-b from-white/14 to-white/0 shadow-xs transition-[translate] dark:from-white/10 duration-180 ease-out group-data-fit/segmented:hidden motion-reduce:transition-none"
      />
      {options.map((o) => {
        const item = (
          <TogglePrimitive
            key={o.value}
            value={o.value}
            disabled={o.disabledReason != null}
            data-slot="segmented-control-item"
            className="inline-flex items-center justify-center gap-1.5 rounded-md from-white/14 to-white/0 px-3 text-sm dark:from-white/10 group-data-fit/segmented:data-pressed:bg-primary group-data-fit/segmented:data-pressed:bg-linear-to-b group-data-fit/segmented:data-pressed:shadow-xs font-medium whitespace-nowrap text-muted-foreground transition-[color,box-shadow] duration-120 ease-out outline-none select-none hover:not-data-pressed:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-pressed:text-primary-foreground data-disabled:pointer-events-none data-disabled:opacity-50 group-data-[size=default]/segmented:h-[30px] group-data-[size=sm]/segmented:h-6 group-data-[size=sm]/segmented:px-2.5 group-data-[size=sm]/segmented:text-xs"
          >
            {o.label}
            {o.count != null ? (
              <span data-slot="segmented-control-count" className="tabular-nums opacity-60">
                {o.count}
              </span>
            ) : null}
          </TogglePrimitive>
        )
        if (o.disabledReason == null) return item
        return (
          <Tooltip key={o.value}>
            <TooltipTrigger render={<span className="grid" />}>
              {item}
            </TooltipTrigger>
            <TooltipContent>{o.disabledReason}</TooltipContent>
          </Tooltip>
        )
      })}
    </ToggleGroupPrimitive>
  )
}

export { SegmentedControl, type SegmentedOption }
