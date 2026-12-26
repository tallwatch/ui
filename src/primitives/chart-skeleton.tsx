"use client";

import { useId, type CSSProperties } from "react";

const GRID_Y = [20, 56, 92, 128] as const;
const TICKS = [0, 1, 2, 3, 4] as const;
const COLUMNS = Array.from({ length: 72 }, (_, i) => 84 + ((i * 53 + ((i * i) % 7) * 5) % 17));
const LEGEND = [0, 1, 2] as const;

const PRIMARY_CURVE =
  "M 0 112 C 42 104, 68 62, 110 74 C 152 86, 178 38, 224 52 C 270 66, 298 92, 342 64 C 368 48, 384 54, 400 46";

function GridLines() {
  return (
    <>
      {GRID_Y.map((y) => (
        <line
          key={y}
          x1={0}
          y1={y}
          x2={400}
          y2={y}
          stroke="var(--border)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </>
  );
}

export function ChartSkeleton({ variant = "area" }: { variant?: "area" | "bar" }) {
  const gradientId = `chart-skel-${useId().replace(/\W/g, "")}`;

  if (variant === "bar") {
    return (
      <div role="status" aria-label="Loading chart" aria-busy="true" className="flex w-full flex-col gap-2">
        <div aria-hidden="true" className="flex h-24 items-end gap-px animate-pulse motion-reduce:animate-none">
          {COLUMNS.map((h, i) => (
            <span
              key={i}
              className="h-(--col-h) min-w-0 flex-1 rounded-xs bg-accent"
              style={{ "--col-h": `${h}%` } as CSSProperties}
            />
          ))}
        </div>
        <div aria-hidden="true" className="flex h-lh items-center justify-between text-xs">
          {LEGEND.map((k) => (
            <span key={k} className="h-2 w-9 rounded-xs bg-accent" />
          ))}
        </div>
        <div aria-hidden="true" className="flex h-lh items-center justify-center gap-4 text-xs">
          {LEGEND.map((k) => (
            <span key={k} className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-xs bg-accent" />
              <span className="h-2 w-14 rounded-xs bg-accent" />
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="Loading chart"
      aria-busy="true"
      className="relative flex h-72 w-full flex-col overflow-hidden"
    >
      <div className="relative min-h-0 w-full flex-1">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 140"
          preserveAspectRatio="none"
          className="size-full"
        >
          <defs>
            <linearGradient id={gradientId} x1={0} y1={0} x2={0} y2={1}>
              <stop offset="0%" stopColor="var(--muted-foreground)" stopOpacity={0.16} />
              <stop offset="100%" stopColor="var(--muted-foreground)" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <GridLines />
          <g className="animate-pulse motion-reduce:animate-none">
            <path d={`${PRIMARY_CURVE} L 400 140 L 0 140 Z`} fill={`url(#${gradientId})`} />
            <path
              d={PRIMARY_CURVE}
              fill="none"
              stroke="var(--input)"
              strokeWidth={1.75}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
      </div>
      <div className="flex items-center justify-between pt-2.5" aria-hidden="true">
        {TICKS.map((k) => (
          <span key={k} className="h-2 w-8 rounded-xs bg-accent" />
        ))}
      </div>
    </div>
  );
}
