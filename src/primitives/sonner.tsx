"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { cn } from "@tallwatch/ui/lib/cn"
import { buttonVariants } from "@tallwatch/ui/primitives/button"
import { CircleCheckIcon, TriangleAlertIcon, OctagonXIcon } from "@tallwatch/ui/icons"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "group/toast data-[expanded=false]:data-[front=false]:*:opacity-0 flex w-(--width) items-start gap-2.5 rounded-lg bg-popover px-4 py-3.5 text-sm text-popover-foreground shadow-md ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring",
          icon: "mt-0.5 flex size-4 shrink-0 items-center justify-center group-data-[type=success]/toast:text-status-up group-data-[type=error]/toast:text-status-down group-data-[type=warning]/toast:text-status-degraded",
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "leading-snug font-semibold text-foreground",
          description: "text-pretty text-muted-foreground",
          actionButton: cn(buttonVariants({ size: "xs" }), "shrink-0 self-center"),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
