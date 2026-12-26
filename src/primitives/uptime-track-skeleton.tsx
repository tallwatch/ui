import { cn } from "@tallwatch/ui/lib/cn";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import type { ReactNode } from "react";

// Same box as UptimeTrack of the same variant, so nothing moves when the days arrive.
export function UptimeTrackSkeleton({
  days = 90,
  variant = "compact",
  title,
}: {
  days?: number;
  variant?: "full" | "compact";
  title?: ReactNode;
}) {
  const compact = variant === "compact";
  const status = { role: "status", "aria-label": "Loading uptime", "aria-busy": true } as const;
  const tray = (
    <div
      {...(compact ? status : { "aria-hidden": true })}
      className={cn(
        "flex w-full gap-px rounded-sm bg-accent inset-shadow-xs",
        compact ? "h-4 p-0.5" : "h-7 p-0.75",
      )}
    >
      {Array.from({ length: days }, (_, i) => (
        <span
          key={i}
          className="min-w-0 flex-1 animate-pulse rounded-xs bg-input/60 motion-reduce:animate-none"
        />
      ))}
    </div>
  );
  if (compact) return tray;
  return (
    <div {...status} className="flex w-full min-w-0 flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="truncate font-medium text-foreground">{title}</span>
        <span className="h-4 w-28 shrink-0"><Skeleton /></span>
      </div>
      {tray}
      <div className="flex justify-between text-xs text-muted-foreground">
        <span className="h-4 w-20"><Skeleton /></span>
        <span>Today</span>
      </div>
    </div>
  );
}
