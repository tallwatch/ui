import { cn } from "@tallwatch/ui/lib/cn"

function Empty({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="empty"
      data-size={size}
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border-dashed p-12 text-center text-balance data-[size=sm]:px-6 data-[size=sm]:py-10",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-2", className)}
      {...props}
    />
  )
}

function EmptyWall({
  className,
  icons,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { icons: React.ReactNode[] }) {
  return (
    <div
      aria-hidden
      data-slot="empty-wall"
      className={cn(
        "flex w-full max-w-sm flex-col items-center gap-3 overflow-hidden py-1 mask-x-from-70%",
        className
      )}
      {...props}
    >
      {[icons.slice(0, 7), icons.slice(7, 13)].map((row, r) => (
        <div key={r} className="flex shrink-0 gap-3">
          {row.map((icon, i) => (
            <span
              key={i}
              className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-card shadow-xs"
            >
              {icon}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function EmptyMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-icon"
      className={cn(
        "mb-2 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "text-base font-semibold text-balance",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm text-pretty text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
  EmptyWall,
}
