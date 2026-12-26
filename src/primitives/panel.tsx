import { cn } from "@tallwatch/ui/lib/cn";
import type { ComponentProps } from "react";

const CONTENT_PADDING = { default: "p-4", sm: "p-3", none: "p-0" } as const;
const CONTENT_STACK = {
  none: "",
  sm: "flex flex-col gap-3",
  md: "flex flex-col gap-4",
  lg: "flex flex-col gap-6",
} as const;
const ACTIONS_LAYOUT = {
  default: "",
  "stack-mobile":
    "w-full flex-col items-stretch sm:w-auto sm:flex-row sm:items-center sm:justify-end",
} as const;

function Panel({
  className,
  size = "default",
  ...props
}: ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="panel"
      data-size={size}
      className={cn(
        "group/panel flex min-w-0 flex-col gap-1 rounded-xl bg-accent p-1 text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function PanelHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-header"
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] items-start has-data-[slot=panel-actions]:grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
      {...props}
    />
  );
}

function PanelHeading({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-heading"
      className={cn("flex min-w-0 flex-col gap-0.5 px-4 py-2 group-data-[size=sm]/panel:px-3 group-data-[size=sm]/panel:py-1", className)}
      {...props}
    />
  );
}

function PanelTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="panel-title"
      className={cn("truncate text-sm text-foreground/70", className)}
      {...props}
    />
  );
}

function PanelDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  );
}

function PanelActions({
  className,
  layout = "default",
  ...props
}: ComponentProps<"div"> & { layout?: keyof typeof ACTIONS_LAYOUT }) {
  return (
    <div
      data-slot="panel-actions"
      className={cn(
        "flex min-h-9 shrink-0 flex-wrap items-center justify-end gap-1 p-1 text-sm text-muted-foreground group-data-[size=sm]/panel:min-h-7 group-data-[size=sm]/panel:p-0 has-[>span]:pr-4",
        ACTIONS_LAYOUT[layout],
        className,
      )}
      {...props}
    />
  );
}

function PanelContent({
  className,
  padding = "default",
  stack = "none",
  ...props
}: ComponentProps<"div"> & {
  padding?: keyof typeof CONTENT_PADDING;
  stack?: keyof typeof CONTENT_STACK;
}) {
  return (
    <div
      data-slot="panel-content"
      className={cn(
        "min-w-0 overflow-hidden rounded-lg bg-card text-card-foreground shadow-xs ring-1 ring-border last:flex-1 [&:has(+[data-slot=panel-footer])]:flex-1",
        CONTENT_PADDING[padding],
        CONTENT_STACK[stack],
        className,
      )}
      {...props}
    />
  );
}

function PanelFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-footer"
      className={cn(
        "flex flex-col gap-2 p-1 has-[>div]:px-4 has-[>div]:py-2 sm:flex-row sm:items-center sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export {
  Panel,
  PanelActions,
  PanelContent,
  PanelDescription,
  PanelFooter,
  PanelHeader,
  PanelHeading,
  PanelTitle,
};
