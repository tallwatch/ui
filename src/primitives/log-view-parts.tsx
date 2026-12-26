"use client";

import { Badge } from "@tallwatch/ui/primitives/badge";
import { LogCell } from "@tallwatch/ui/primitives/log-view";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";
import { type ReactNode, useEffect, useRef } from "react";

const pad = (n: number, size = 2) => String(n).padStart(size, "0");
const clock = (d: Date) =>
  `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;

const STEPS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
  ["second", 1],
];

function ago(d: Date): string {
  const s = (d.getTime() - Date.now()) / 1000;
  const [unit, size] = STEPS.find(([, n]) => Math.abs(s) >= n) ?? ["second", 1];
  return new Intl.RelativeTimeFormat(undefined, { numeric: "auto" }).format(Math.round(s / size), unit);
}

function LogTime({ iso }: { iso: string }) {
  const d = new Date(iso);
  const time = clock(d);
  return (
    <LogCell width={21}>
      <Tooltip>
        <TooltipTrigger render={<time dateTime={iso} />}>
          <span className="text-muted-foreground">
            {d.toLocaleDateString(undefined, { month: "short", day: "2-digit" })}{" "}
          </span>
          {time.slice(0, 8)}
          <span className="text-muted-foreground">{time.slice(8)}</span>
        </TooltipTrigger>
        <TooltipContent side="right" align="start">
          <span className="flex flex-col gap-1 text-start">
            <TimeLine label="Timestamp" value={String(d.getTime())} />
            <TimeLine label="UTC" value={d.toISOString()} />
            <TimeLine
              label={Intl.DateTimeFormat().resolvedOptions().timeZone}
              value={`${d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}, ${time}`}
            />
            <TimeLine label="Relative" value={ago(d)} />
          </span>
        </TooltipContent>
      </Tooltip>
    </LogCell>
  );
}

function TimeLine({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex items-baseline justify-between gap-4">
      <span className="text-background/60">{label}</span>
      <span className="tabular-nums">{value}</span>
    </span>
  );
}

function LogMarker({ badge, children }: { badge: string; children: ReactNode }) {
  return (
    <div
      role="listitem"
      data-slot="log-marker"
      className="flex h-7 items-center border-b border-border bg-primary/30 font-sans text-xs text-muted-foreground"
    >
      <span className="sticky start-0 flex items-center gap-2 px-4">
        <Badge>{badge}</Badge>
        {children}
      </span>
    </div>
  );
}

function LogSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <div aria-hidden>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex h-8 items-center gap-4 border-b border-border px-4">
          <div className="h-3 w-36 shrink-0"><Skeleton /></div>
          <div className="h-3 w-16 shrink-0"><Skeleton /></div>
          <div className="h-3 w-full max-w-md"><Skeleton /></div>
        </div>
      ))}
    </div>
  );
}

function LogLoadMore({
  hasMore,
  loading,
  onLoadMore,
}: {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasMore || loading) return;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && onLoadMore(), { rootMargin: "240px" });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, onLoadMore]);
  if (!hasMore) return null;
  return (
    <div ref={ref} aria-hidden>
      <LogSkeleton rows={3} />
    </div>
  );
}

export { LogLoadMore, LogMarker, LogSkeleton, LogTime };
