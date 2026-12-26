"use client";

import { type CapKind, isNoData, type UptimeDay } from "@tallwatch/ui/lib/uptime-track";
import { cn } from "@tallwatch/ui/lib/cn";
import { useState } from "react";

const CAP: Record<CapKind, string> = {
  down: "bg-status-down",
  degraded: "bg-status-degraded",
  maintenance: "bg-status-maintenance",
};

// Mirrors trackSlots in CSS against the tray's width, so the server render already
// shows the right days: 90 need 359px, 60 need 239px; a 2px gap once bars reach 5px.
function fitClass(age: number, cap: number) {
  const gap =
    cap >= 90
      ? "not-last:mr-px @min-[628px]:not-last:mr-0.5 @min-[208px]:@max-[239px]:not-last:mr-0.5"
      : cap >= 60
        ? "not-last:mr-px @min-[418px]:not-last:mr-0.5 @min-[208px]:@max-[239px]:not-last:mr-0.5"
        : "not-last:mr-px @min-[208px]:not-last:mr-0.5";
  const hide = age >= 60 ? "@max-[359px]:hidden" : age >= 30 ? "@max-[239px]:hidden" : "";
  return cn(gap, hide);
}

export function UptimeTrackDay({
  day,
  caps,
  active,
  dimmed,
  enter,
  age,
  cap,
}: {
  day: UptimeDay;
  caps: ReadonlyArray<{ kind: CapKind; px: number }>;
  active: boolean;
  dimmed: boolean;
  enter: boolean;
  /** Days before today, and the most days the track can show. */
  age: number;
  cap: number;
}) {
  const [animate] = useState(enter);
  const noData = isNoData(day);
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative min-w-0 flex-1 overflow-hidden rounded-xs transition-opacity duration-120 ease-out",
        fitClass(age, cap),
        // No shadows on bars or caps: a list draws thousands, and resizing the page repaints them all each frame.
        noData ? "bg-foreground/10" : "bg-status-up",
        active
          ? "ring-1 ring-foreground/60 ring-inset"
          : day.partial && "ring-1 ring-foreground/25 ring-inset",
        dimmed && "opacity-45",
        animate && "motion-safe:animate-in motion-safe:fade-in",
      )}
    >
      {caps.length > 0 ? (
        <span className="absolute inset-x-0 top-0 flex flex-col">
          {caps.map((c) => (
            <span
              key={c.kind}
              className={CAP[c.kind]}
              style={{ height: c.px }}
            />
          ))}
        </span>
      ) : null}
    </span>
  );
}

/** "N days ago" for the oldest shown day; the label row is as wide as the tray plus its 6px padding. */
export function UptimeTrackStart({ cap }: { cap: number }) {
  if (cap >= 90) {
    return (
      <span>
        <span className="@max-[365px]:hidden">90 days ago</span>
        <span className="hidden @min-[245px]:@max-[365px]:inline">60 days ago</span>
        <span className="@min-[245px]:hidden">30 days ago</span>
      </span>
    );
  }
  if (cap >= 60) {
    return (
      <span>
        <span className="@max-[245px]:hidden">60 days ago</span>
        <span className="@min-[245px]:hidden">30 days ago</span>
      </span>
    );
  }
  return <span>{cap} days ago</span>;
}
