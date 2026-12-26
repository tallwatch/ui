"use client"

import { StackedBar, type StackedBarSegment } from "@tallwatch/ui/primitives/stacked-bar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip"
import { type CSSProperties, type KeyboardEvent, type ReactNode, useRef, useState } from "react"

export type StackedColumn = {
  key: string
  label: string
  segments: ReadonlyArray<StackedBarSegment>
  tooltip: ReactNode
  onSelect?: () => void
}

const total = (column: StackedColumn) => column.segments.reduce((sum, s) => sum + s.value, 0)

function StackedColumns({ columns, label }: { columns: ReadonlyArray<StackedColumn>; label: string }) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(0)
  const last = columns.length - 1
  const focusIndex = Math.min(focused, last)
  const max = Math.max(...columns.map(total), 1)

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const next = Math.min(last, Math.max(0, focusIndex + step))
    setFocused(next)
    const button = rowRef.current?.children[next] as HTMLElement | undefined
    button?.focus()
  }

  return (
    <div
      ref={rowRef}
      role="toolbar"
      aria-orientation="horizontal"
      aria-label={label}
      onKeyDown={onKeyDown}
      data-slot="stacked-columns"
      className="flex h-24 items-end gap-px [&:has(>:hover)>:not(:hover)]:opacity-45 [&:has(>:focus-visible)>:not(:focus-visible)]:opacity-45"
    >
      {columns.map((column, i) => (
        <Tooltip key={column.key}>
          <TooltipTrigger
            delay={0}
            render={
              <button
                type="button"
                aria-label={column.label}
                tabIndex={i === focusIndex ? 0 : -1}
                onFocus={() => setFocused(i)}
                onClick={column.onSelect}
                className="relative h-full min-w-0 flex-1 outline-none transition-opacity duration-120 ease-out focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            }
          >
            <span
              className="absolute inset-x-0 bottom-0 h-(--bar-h) min-h-min"
              style={{ "--bar-h": `max(2px, ${(total(column) / max) * 100}%)` } as CSSProperties}
            >
              <StackedBar orientation="vertical" segments={column.segments} />
            </span>
          </TooltipTrigger>
          <TooltipContent>{column.tooltip}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

export { StackedColumns }
