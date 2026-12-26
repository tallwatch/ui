import { cn } from "@tallwatch/ui/lib/cn"
import { Loader2Icon } from "@tallwatch/ui/icons"

const SIZE = { sm: "size-3", default: "size-4", lg: "size-6" } as const

function Spinner({
  className,
  label,
  size = "default",
  ...props
}: React.ComponentProps<"svg"> & { label?: string; size?: keyof typeof SIZE }) {
  return (
    <Loader2Icon
      data-slot="spinner"
      {...(label ? { role: "status", "aria-label": label } : { "aria-hidden": true })}
      className={cn(SIZE[size], "animate-spin motion-reduce:animate-[spin_2s_linear_infinite]", className)}
      {...props}
    />
  )
}

export { Spinner }
