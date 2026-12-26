"use client";

import { Icon, type IconRef } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";
import { type DisplayState, STATE_TINT } from "@tallwatch/ui/primitives/badge";
import type { ReactNode } from "react";

const NEUTRAL = "border-border bg-muted text-muted-foreground";

export function Timeline({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div data-slot="timeline" className="flex flex-col gap-4">
      {children}
    </div>
  );
}

export function TimelineList({ children }: { children: ReactNode }) {
  return (
    <ol data-slot="timeline-list" className="flex flex-col">
      {children}
    </ol>
  );
}

export function TimelineRow({
  marker,
  markerAlign = "top",
  children,
}: {
  marker: ReactNode;
  markerAlign?: "top" | "panel" | "center";
  children: ReactNode;
}) {
  return (
    <li className="group/timeline-row grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
      <div className="flex w-7 shrink-0 flex-col items-center self-stretch">
        <span
          aria-hidden="true"
          className={cn(
            "w-px bg-border in-[li:first-child]:bg-transparent",
            markerAlign === "top" && "h-0",
            markerAlign === "panel" && "h-1.5",
            markerAlign === "center" && "flex-1",
          )}
        />
        <div className="shrink-0">{marker}</div>
        <span
          aria-hidden="true"
          className="w-px flex-1 bg-border in-[li:last-child]:bg-transparent"
        />
      </div>
      <div className="min-w-0 pb-5 group-last/timeline-row:pb-0">{children}</div>
    </li>
  );
}

export function TimelineItem({
  icon,
  state,
  time,
  title,
  actor,
  children,
}: {
  icon: IconRef;
  state?: DisplayState;
  time: ReactNode;
  title: ReactNode;
  actor?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <TimelineRow
      marker={
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-md border",
            state ? STATE_TINT[state] : NEUTRAL,
          )}
        >
          <Icon icon={icon} size="md" contrast="flat" aria-hidden />
        </span>
      }
    >
      <div className="flex min-w-0 flex-col gap-0.5 pt-1">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="min-w-0 truncate text-sm font-medium">{title}</span>
          <span className="ms-auto shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {time}
          </span>
        </div>
        {actor == null ? null : (
          <span className="text-xs text-muted-foreground">{actor}</span>
        )}
        {children == null ? null : (
          <div className="text-sm text-pretty text-muted-foreground">{children}</div>
        )}
      </div>
    </TimelineRow>
  );
}
