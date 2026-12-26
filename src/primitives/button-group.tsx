import { cn } from "@tallwatch/ui/lib/cn"

const WIDTH = {
  auto: "w-fit",
  responsive: "w-full md:w-auto",
} as const

const VARIANT = {
  default: "",
  quiet:
    "hover:*:bg-secondary! has-aria-expanded:*:bg-secondary! [&>[data-slot]:hover]:bg-secondary/80! [&>[data-slot][aria-expanded=true]]:bg-secondary/80! hover:*:text-foreground has-aria-expanded:*:text-foreground",
} as const

function ButtonGroup({
  className,
  width = "auto",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { width?: keyof typeof WIDTH; variant?: keyof typeof VARIANT }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      className={cn(
        "flex items-stretch *:focus-visible:relative *:focus-visible:z-10 *:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-md! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
        WIDTH[width],
        VARIANT[variant],
        className
      )}
      {...props}
    />
  )
}

export { ButtonGroup }
