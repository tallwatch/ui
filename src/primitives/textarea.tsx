import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cn } from "@tallwatch/ui/lib/cn"

const SIZE = {
  default: "min-h-16",
  md: "min-h-24",
  lg: "min-h-32",
  xl: "min-h-64",
} as const

function Textarea({
  className,
  size = "default",
  mono = false,
  id,
  ...props
}: React.ComponentProps<"textarea"> & {
  size?: keyof typeof SIZE
  mono?: boolean
}) {
  return (
    <FieldPrimitive.Control
      id={id}
      render={
        <textarea
          data-slot="textarea"
          className={cn(
            "flex field-sizing-content w-full px-2.5 py-2 text-base pointer-fine:text-sm rounded-md border border-input bg-transparent shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
            SIZE[size],
            mono && "font-mono",
            className
          )}
          {...props}
        />
      }
    />
  )
}

export { Textarea }
