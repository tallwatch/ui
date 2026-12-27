"use client";

import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";
import { cn } from "@tallwatch/ui/lib/cn";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useState,
} from "react";

type UsageState = "ok" | "warn" | "over" | "exceeded";
type SegmentTone = "neutral" | "warn" | "over";

const WARN_AT = 0.8;
const PROPORTIONAL_SEGMENTS = 32;

function usageMeter(used: number, max: number) {
  const segments = max <= 40 ? Math.max(1, max) : PROPORTIONAL_SEGMENTS;
  const ratio = max > 0 ? used / max : 1;
  const state: UsageState =
    used > max
      ? "exceeded"
      : used >= max
        ? "over"
        : ratio >= WARN_AT
          ? "warn"
          : "ok";
  const atCap = state === "over" || state === "exceeded";
  const filled = atCap ? segments : Math.floor(ratio * segments);
  const tones: SegmentTone[] = Array.from({ length: segments }, (_, i) =>
    atCap ? "over" : (i + 1) / segments > WARN_AT ? "warn" : "neutral",
  );
  return { filled, state, tones };
}

function usageCaption(
  used: number,
  max: number,
  state: UsageState,
): string | null {
  if (state === "warn") return `${max - used} left`;
  if (state === "over") return "Limit reached";
  if (state === "exceeded") return `${used - max} over your plan`;
  return null;
}

function usageValueText(
  used: number,
  max: number,
  unit: string,
  state: UsageState,
): string {
  const pct = Math.floor((max > 0 ? used / max : 1) * 100);
  const cap = state === "over" || state === "exceeded" ? ", limit reached" : "";
  return `${used} of ${max} ${unit}, ${pct} percent${cap}`;
}

const FILL: Record<SegmentTone, string> = {
  neutral: "bg-muted-foreground",
  warn: "bg-status-degraded",
  over: "bg-status-down",
};
const INK: Record<UsageState, string> = {
  ok: "text-foreground",
  warn: "text-status-degraded-foreground",
  over: "text-status-down-foreground",
  exceeded: "text-status-down-foreground",
};

export function UsageMeter({
  label,
  value,
  max,
  unit,
  action,
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
  action?: ReactNode;
}) {
  const m = usageMeter(value, max);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const atCap = m.state === "over" || m.state === "exceeded";
  const caption = usageCaption(value, max, m.state);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="truncate text-foreground">{label}</span>
        <span className="shrink-0 tabular-nums">
          <span
            className={cn(
              "transition-colors duration-180 ease-out",
              INK[m.state],
            )}
          >
            <AnimatedNumber value={value} />
          </span>
          <span className="text-muted-foreground">
            {" / "}
            {max} {unit}
          </span>
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(value, max)}
        aria-valuetext={usageValueText(value, max, unit, m.state)}
        className="flex h-5 gap-0.5 rounded-sm bg-accent p-0.75 inset-shadow-xs"
      >
        {m.tones.map((tone, i) => {
          const on = i < m.filled;
          return (
            <Segment
              key={`${i}:${on}:${tone}`}
              on={on}
              tone={tone}
              enter={ready}
            />
          );
        })}
      </div>
      {caption ? (
        <div className="flex items-baseline justify-between gap-3 text-xs">
          <span className={atCap ? INK[m.state] : "text-muted-foreground"}>
            {caption}
          </span>
          {atCap && action ? <span className="shrink-0">{action}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export function InlineMeter({
  label,
  value,
  detail,
}: {
  label: string;
  value: number | null;
  detail?: string;
}) {
  if (value === null) {
    return (
      <span className="text-muted-foreground">
        <span aria-hidden="true">—</span>
        <span className="sr-only">No data</span>
      </span>
    );
  }
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  const m = usageMeter(Math.floor(pct / 10), 10);
  return (
    <span
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={`${pct}%`}
      title={detail}
      className="inline-flex items-center gap-2 align-middle tabular-nums"
    >
      <span
        aria-hidden="true"
        className="flex h-3 w-12 gap-px rounded-xs bg-accent p-0.5 inset-shadow-xs"
      >
        {m.tones.map((tone, i) => (
          <span
            key={i}
            className={cn(
              "min-w-0 flex-1 rounded-[1px]",
              i < m.filled ? FILL[tone] : "bg-foreground/10",
            )}
          />
        ))}
      </span>
      <span className={cn("min-w-[4ch] text-right", INK[m.state])}>{pct}%</span>
    </span>
  );
}

const STROKE: Record<UsageState, string> = {
  ok: "stroke-primary",
  warn: "stroke-status-degraded",
  over: "stroke-status-down",
  exceeded: "stroke-status-down",
};

export function RingMeter({
  label,
  value,
  of,
}: {
  label: string;
  value: number | null;
  of?: string;
}) {
  const pct =
    value === null ? null : Math.min(100, Math.max(0, Math.round(value)));
  const state = pct === null || of ? "ok" : usageMeter(pct, 100).state;
  const a11y: ComponentProps<"span"> =
    pct === null
      ? {}
      : {
          role: "meter",
          "aria-label": label,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pct,
          "aria-valuetext": of ? `${pct}% of ${of}` : `${pct}%`,
        };
  return (
    <span
      {...a11y}
      className="inline-block size-10 shrink-0"
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="size-full"
      >
        <g
          transform="rotate(135 50 50)"
          fill="none"
          strokeWidth={11}
          strokeLinecap="round"
        >
          <circle
            cx={50}
            cy={50}
            r={44}
            pathLength={100}
            strokeDasharray="75 100"
            className="stroke-accent"
          />
          {pct ? (
            <circle
              cx={50}
              cy={50}
              r={44}
              pathLength={100}
              strokeDasharray={`${pct * 0.75} 100`}
              className={cn(
                "transition-[stroke-dasharray,stroke] duration-240 ease-out motion-reduce:transition-none",
                STROKE[state],
              )}
            />
          ) : null}
        </g>
      </svg>
    </span>
  );
}

function Segment({
  on,
  tone,
  enter,
}: {
  on: boolean;
  tone: SegmentTone;
  enter: boolean;
}) {
  const [animate] = useState(enter);
  return (
    <span
      aria-hidden="true"
      className={cn(
        "min-w-0 flex-1 rounded-xs",
        on ? `${FILL[tone]} shadow-xs` : "bg-foreground/10",
        animate && "motion-safe:animate-in motion-safe:fade-in",
      )}
    />
  );
}
