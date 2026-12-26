"use client"

import { cn } from "@tallwatch/ui/lib/cn"
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip"
import type { CSSProperties, ReactElement } from "react"

export type StackedBarSegment = {
  key: string
  label: string
  value: number
  display: string
  fill: string
  render?: ReactElement
}

const SEGMENT = {
  horizontal: "h-2 min-w-1 rounded-full",
  vertical: "w-full min-h-0.5 rounded-xs",
}

function StackedBar({
  segments,
  label,
  orientation = "horizontal",
}: {
  segments: ReadonlyArray<StackedBarSegment>
  label?: string
  orientation?: "horizontal" | "vertical"
}) {
  const shown = segments.filter((s) => s.value > 0)
  const vertical = orientation === "vertical"
  const segmentClass = (fill: string) =>
    cn(
      "block grow-(--grow) basis-0",
      SEGMENT[orientation],
      label && "outline-none transition-opacity duration-120 ease-out focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
      fill
    )
  return (
    <div
      {...(label ? { role: "group", "aria-label": label } : { "aria-hidden": true })}
      data-slot="stacked-bar"
      data-orientation={orientation}
      className={cn(
        vertical
          ? "flex size-full flex-col gap-px"
          : "flex w-full items-stretch gap-0.5 rounded-full",
        shown.length === 0 && (vertical ? "rounded-xs bg-muted" : "h-2 bg-muted"),
        !vertical && shown.length > 1 && "border border-input bg-muted/50 p-0.5",
        label && "[&:has(>:hover)>:not(:hover)]:opacity-45 [&:has(>:focus-visible)>:not(:focus-visible)]:opacity-45"
      )}
    >
      {shown.map((s) => {
        const style = { "--grow": s.value } as CSSProperties
        if (!label) return <span key={s.key} className={segmentClass(s.fill)} style={style} />
        return (
          <Tooltip key={s.key} trackCursorAxis={vertical ? "y" : "x"}>
            <TooltipTrigger
              delay={0}
              render={s.render ?? <span role="img" />}
              aria-label={`${s.label}: ${s.display}`}
              className={segmentClass(s.fill)}
              style={style}
            />
            <TooltipContent>
              <span className="flex items-center gap-1.5">
                <span aria-hidden className={cn("size-2 shrink-0 rounded-xs", s.fill)} />
                {s.label}
                <span className="font-semibold tabular-nums">{s.display}</span>
              </span>
            </TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}

export { StackedBar }
