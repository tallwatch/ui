"use client"

import * as React from "react"
import { ChevronRight } from "@tallwatch/ui/icons"
import { Icon } from "@tallwatch/ui/icons/icon"
import { cn } from "@tallwatch/ui/lib/cn"
import { TableCell } from "@tallwatch/ui/primitives/table"

type TreeCellProps = Omit<React.ComponentProps<typeof TableCell>, "children"> & {
  children: React.ReactNode
  /** A parent row: shows a toggle, and while open a line down to its first child. */
  expanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  /** A child row: `last` ends its parent's line here. */
  branch?: "middle" | "last"
}

// Lines sit in the cell's start padding, so a tree cell is always a row's first cell.
const GUIDE = "pointer-events-none absolute inset-y-0 start-4 w-8"

function TableTreeCell({ expanded, onExpandedChange, branch, children, ...props }: TreeCellProps) {
  const parent = expanded !== undefined
  const id = React.useId()
  return (
    <TableCell data-slot="table-tree-cell" className="relative" {...props}>
      {branch ? (
        <span
          aria-hidden
          className={cn(
            GUIDE,
            "before:absolute before:start-2 before:top-0 before:border-s before:border-border",
            branch === "last"
              ? "before:h-1/2 before:w-6 before:rounded-es-md before:border-b"
              : "before:bottom-0 after:absolute after:start-2 after:top-1/2 after:w-6 after:border-t after:border-border"
          )}
        />
      ) : null}
      {expanded ? (
        <span
          aria-hidden
          className={cn(GUIDE, "before:absolute before:start-2 before:top-[calc(50%+0.625rem)] before:bottom-0 before:border-s before:border-border")}
        />
      ) : null}
      <div className="flex min-w-0 items-center gap-2">
        {parent ? (
          <button
            type="button"
            id={id}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse" : "Expand"}
            aria-labelledby={`${id} ${id}-row`}
            className="flex size-4 shrink-0 items-center justify-center rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:transition-transform aria-expanded:[&_svg]:rotate-90"
            onClick={(e) => {
              e.stopPropagation()
              onExpandedChange?.(!expanded)
            }}
          >
            <Icon icon={ChevronRight} size="md" tone="muted" />
          </button>
        ) : (
          <span aria-hidden className={branch ? "w-8 shrink-0" : "w-4 shrink-0"} />
        )}
        <div id={`${id}-row`} className="contents">
          {children}
        </div>
      </div>
    </TableCell>
  )
}

export { TableTreeCell }
