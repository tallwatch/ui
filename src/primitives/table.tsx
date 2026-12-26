"use client"

import * as React from "react"
import type { ReactNode } from "react"
import { cn } from "@tallwatch/ui/lib/cn"

const ALIGN = { start: "text-left", center: "text-center", end: "text-right" } as const
const TONE = { default: "", muted: "text-muted-foreground" } as const
const WIDTH = { auto: "", shrink: "w-0", xs: "w-10", md: "w-40", fill: "min-w-48" } as const
const WRAP = { normal: "whitespace-normal", anywhere: "whitespace-normal wrap-break-word" } as const
const WEIGHT = { medium: "font-medium" } as const

export type ColumnStyle = {
  align?: keyof typeof ALIGN
  tone?: keyof typeof TONE
  width?: keyof typeof WIDTH
  wrap?: keyof typeof WRAP
  weight?: keyof typeof WEIGHT
}

function columnClass(s: ColumnStyle = {}): string {
  return cn(
    ALIGN[s.align ?? "start"],
    TONE[s.tone ?? "default"],
    WIDTH[s.width ?? "auto"],
    s.wrap && WRAP[s.wrap],
    s.weight && WEIGHT[s.weight],
  )
}

function splitColumn<P extends ColumnStyle>({
  align,
  tone,
  width,
  wrap,
  weight,
  ...rest
}: P): [ColumnStyle, Omit<P, keyof ColumnStyle>] {
  return [{ align, tone, width, wrap, weight }, rest]
}

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto overscroll-x-none"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "bg-muted/60 [&_tr]:border-b [&_tr]:border-border [&_tr]:hover:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableRow({
  className,
  interactive = false,
  defer = false,
  ...props
}: React.ComponentProps<"tr"> & {
  interactive?: boolean
  defer?: boolean
}) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors duration-120 ease-out hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted data-selected:bg-muted",
        interactive && "cursor-pointer",
        defer && "[contain-intrinsic-size:auto_3.25rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...all }: Omit<React.ComponentProps<"th">, keyof ColumnStyle> & ColumnStyle) {
  const [column, props] = splitColumn(all)
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-11 px-4 text-left align-middle text-sm font-medium whitespace-nowrap text-muted-foreground",
        columnClass(column),
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...all }: Omit<React.ComponentProps<"td">, keyof ColumnStyle> & ColumnStyle) {
  const [column, props] = splitColumn(all)
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "h-11 px-4 py-2 align-middle whitespace-nowrap [&_a]:no-underline!",
        columnClass(column),
        className
      )}
      {...props}
    />
  )
}

export type TableSkeletonCell = { node: ReactNode; column?: ColumnStyle }

function TableSkeletonRows({ rows = 5, cells }: { rows?: number; cells: TableSkeletonCell[] }) {
  return Array.from({ length: rows }, (_, row) => (
    <TableRow key={row}>
      {cells.map((cell, i) => (
        <TableCell key={i} {...cell.column}>
          {cell.node}
        </TableCell>
      ))}
    </TableRow>
  ))
}

export {
  Table,
  TableSkeletonRows,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
}
