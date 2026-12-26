import { cn } from "@tallwatch/ui/lib/cn"

const SHAPE = {
  rounded: "rounded",
  card: "rounded-xl",
  flat: "rounded-none",
} as const

function Skeleton({
  className,
  shape = "rounded",
  ...props
}: React.ComponentProps<"div"> & { shape?: keyof typeof SHAPE }) {
  return (
    <div
      data-slot="skeleton"
      className={cn("size-full animate-pulse bg-accent motion-reduce:animate-none", SHAPE[shape], className)}
      {...props}
    />
  )
}

export { Skeleton }
