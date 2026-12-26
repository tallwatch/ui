"use client"

import type { ReactNode } from "react"
import { createPortal } from "react-dom"
import { X } from "@tallwatch/ui/icons"
import { Icon } from "@tallwatch/ui/icons/icon"
import { Button } from "@tallwatch/ui/primitives/button"
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group"

function SelectionBar({
  count,
  totalCount,
  allSelected,
  onSelectAll,
  onClear,
  busy = false,
  label,
  children,
}: {
  count: number
  totalCount: number
  allSelected: boolean
  onSelectAll: () => void
  onClear: () => void
  busy?: boolean
  label: string
  children: ReactNode
}) {
  if (typeof document === "undefined") return null
  return createPortal(
    <div
      data-slot="selection-bar"
      className="pointer-events-none fixed inset-x-0 bottom-19 z-999 flex justify-center px-4 pb-safe md:bottom-12 md:pb-0"
    >
      <div
        role="toolbar"
        aria-label={label}
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-border bg-popover p-1.5 text-foreground shadow-md transition-[opacity,translate] duration-180 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
      >
        <span
          aria-live="polite"
          className="px-2 text-sm font-medium whitespace-nowrap tabular-nums"
        >
          {count} selected
        </span>
        {!allSelected && totalCount > count ? (
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground max-sm:hidden"
            onClick={onSelectAll}
            disabled={busy}
          >
            Select all {totalCount}
          </Button>
        ) : null}
        <ButtonGroup className="ml-1">{children}</ButtonGroup>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Clear selection"
          onClick={onClear}
          disabled={busy}
        >
          <Icon icon={X} />
        </Button>
      </div>
    </div>,
    document.body
  )
}

export { SelectionBar }
