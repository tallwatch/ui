"use client"

import { useTheme } from "next-themes"
import type { CSSProperties } from "react"
import { Toaster as Sonner, type ToasterProps, useSonner } from "sonner"
import { cn } from "@tallwatch/ui/lib/cn"
import { buttonVariants } from "@tallwatch/ui/primitives/button"
import { Spinner } from "@tallwatch/ui/primitives/spinner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon } from "@tallwatch/ui/icons"

// The line along the bottom is a background, so it needs no element Sonner doesn't draw.
const TIME_LEFT = "@keyframes toast-time-left { from { background-size: 100% 2px } to { background-size: 0 2px } }"

function Toaster({ duration = 4000, ...props }: Omit<ToasterProps, "expand">) {
  const { theme = "system" } = useTheme()
  const { toasts } = useSonner()
  // Sonner doesn't say how long one toast has left. With a time of its own, or an id that restarts
  // it, the line would be wrong, so it hides. shortcut: a background tab stops the timer but not
  // the line, fix it if Sonner ever exposes the time left.
  const unknown = toasts.some((t) => !t.action && !t.cancel && (t.duration != null || typeof t.id === "string"))

  return (
    <>
      <style href="toast-time-left" precedence="default">
        {TIME_LEFT}
      </style>
      <Sonner
        theme={theme as ToasterProps["theme"]}
        className="toaster group"
        duration={duration}
        offset={16}
        gap={8}
        style={
          {
            "--toast-time": `${duration}ms`,
            "--toast-line": unknown ? "transparent" : "var(--muted-foreground)",
          } as CSSProperties
        }
        icons={{
          success: <CircleCheckIcon className="size-4" />,
          info: <InfoIcon className="size-4" />,
          warning: <TriangleAlertIcon className="size-4" />,
          error: <OctagonXIcon className="size-4" />,
          loading: <Spinner />,
        }}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: cn(
              "group/toast data-[expanded=false]:data-[front=false]:*:opacity-0 flex w-(--width) flex-wrap items-start gap-x-2.5 gap-y-3 rounded-lg bg-popover px-4 py-3.5 text-sm text-popover-foreground shadow-md ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "bg-linear-to-r from-(--toast-line)/50 to-(--toast-line)/50 bg-[size:0_2px] bg-bottom-left bg-no-repeat not-data-[type=loading]:not-has-data-button:animate-[toast-time-left_var(--toast-time)_linear] data-[expanded=true]:[animation-play-state:paused]!"
            ),
            // `relative` holds the spinner, which Sonner positions over the icon.
            icon: "relative mt-0.5 flex size-4 shrink-0 items-center justify-center group-data-[type=success]/toast:text-status-up group-data-[type=info]/toast:text-status-maintenance group-data-[type=error]/toast:text-status-down group-data-[type=warning]/toast:text-status-degraded",
            content: "flex min-w-0 basis-0 grow flex-col gap-0.5 group-has-data-button/toast:basis-[calc(100%-26px)]",
            title: "leading-snug font-medium text-foreground",
            description: "text-pretty text-muted-foreground",
            // Under the title, with its words where the title starts.
            cancelButton: cn(buttonVariants({ variant: "ghost", size: "xs" }), "-ms-2 shrink-0 group-has-data-icon/toast:ms-4.5"),
            actionButton: cn(buttonVariants({ size: "xs" }), "shrink-0 group-has-data-icon/toast:[[data-content]+&]:ms-6.5"),
          },
        }}
        {...props}
      />
    </>
  )
}

export { Toaster }
