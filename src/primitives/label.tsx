"use client"

import * as React from "react"
import { cn } from "@tallwatch/ui/lib/cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={`text-sm font-medium ${cn(
        "flex items-center gap-2 select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50",
        className
      )}`}
      {...props}
    />
  )
}

export { Label }
