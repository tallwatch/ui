import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@tallwatch/ui/lib/cn"
import { Icon } from "@tallwatch/ui/icons/icon"
import { type FeedbackIntent, INTENT_TINT, MARK } from "@tallwatch/ui/primitives/badge"

const INTENT_EDGE: Record<FeedbackIntent, string> = {
  info: "border-status-maintenance/20",
  success: "border-status-up/20",
  warning: "border-status-degraded/20",
  danger: "border-status-down/20",
}

const intentVariants = Object.fromEntries(
  Object.entries(INTENT_TINT).map(([intent, tint]) => [
    intent,
    `${tint} ${INTENT_EDGE[intent as FeedbackIntent]} *:data-[slot=alert-description]:text-current`,
  ]),
) as Record<FeedbackIntent, string>

const alertVariants = cva(
  "group/alert @container/alert grid w-full grid-cols-[auto_minmax(0,1fr)_auto] gap-y-1 rounded-md border px-3 py-2.5 text-left text-sm has-data-[slot=alert-action]:not-has-data-[slot=alert-description]:items-center *:[svg]:mr-2.5 *:[svg]:size-5",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground *:[svg]:text-muted-foreground",
        ...intentVariants,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  const mark = MARK[variant ?? "default"]
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {mark ? <Icon icon={mark.icon} className={mark.color} aria-hidden /> : null}
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 font-medium text-pretty wrap-break-word [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-pretty wrap-break-word text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-1",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-2 mt-1.5 flex flex-wrap items-center gap-1.5 *:[a]:h-7 *:[button]:h-7 @lg/alert:col-start-3 @lg/alert:row-span-2 @lg/alert:row-start-1 @lg/alert:mt-0 @lg/alert:ml-4 @lg/alert:self-end",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
