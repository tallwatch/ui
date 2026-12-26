"use client";

import { ArrowDownSolid, ArrowUpSolid, PausedSolid } from "@tallwatch/ui/icons";
import { cn } from "@tallwatch/ui/lib/cn";
import {
  AnimatedNumber,
  type AnimatedNumberFormat,
} from "@tallwatch/ui/primitives/animated-number";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import { RingMeter } from "@tallwatch/ui/primitives/usage-meter";
import type { ComponentProps, ReactNode } from "react";

type DeltaInput = {
  delta: number | null;
  unit?: string;
  higherIsBetter?: boolean;
  flatThreshold?: number;
  formatValue?: (abs: number) => string;
};

export type KpiTileProps = Omit<ComponentProps<"div">, "children"> & {
  label: string;
  value: ReactNode;
  valueFormat?: AnimatedNumberFormat;
  unit?: string;
  delta?: DeltaInput;
  meter?: boolean | { pct: number | null; of: string };
  pending?: boolean;
};

function MetricValue({
  value,
  format,
  unit,
}: {
  value: ReactNode;
  format?: AnimatedNumberFormat;
  unit?: string;
}) {
  if (value == null || value === "") {
    return (
      <span className="text-lg font-semibold text-muted-foreground">
        <span aria-hidden="true">—</span>
        <span className="sr-only">No data</span>
      </span>
    );
  }
  return (
    <span className="text-lg font-semibold tracking-tight whitespace-nowrap tabular-nums text-foreground">
      {typeof value === "number" ? (
        <AnimatedNumber value={value} format={format} />
      ) : (
        value
      )}
      {unit ? (
        <span
          className={cn(
            "text-sm font-normal tracking-normal text-muted-foreground",
            unit !== "%" && "ml-1",
          )}
        >
          {unit}
        </span>
      ) : null}
    </span>
  );
}

/** The arrow says which way the figure moved, its colour whether that is good. */
function Delta({
  delta,
  unit = "",
  higherIsBetter = true,
  flatThreshold = 0.001,
  formatValue,
}: DeltaInput) {
  if (delta === null) return null;
  const abs = Math.abs(delta);
  const name = unit.trim();
  const suffix = name === "" || name === "%" ? name : ` ${name}`;
  const format = { maximumFractionDigits: name === "ms" ? 0 : 2 };
  if (abs < flatThreshold) {
    return (
      <Badge
        variant="secondary"
        icon={PausedSolid}
        className="[&>svg]:text-status-unknown"
      >
        <span aria-hidden="true">{`0${suffix}`}</span>
        <span className="sr-only">No change vs previous period</span>
      </Badge>
    );
  }
  const up = delta > 0;
  const better = up === higherIsBetter;
  const text = `${formatValue ? formatValue(abs) : abs.toLocaleString("en-US", format)}${suffix}`;
  return (
    <Badge
      variant="secondary"
      icon={up ? ArrowUpSolid : ArrowDownSolid}
      className={better ? "[&>svg]:text-status-up" : "[&>svg]:text-status-down"}
    >
      <span aria-hidden="true">
        {formatValue ? (
          text
        ) : (
          <AnimatedNumber
            value={abs}
            format={format}
            suffix={suffix || undefined}
          />
        )}
      </span>
      <span className="sr-only">
        {`${up ? "Up" : "Down"} ${text} vs previous period, ${better ? "better" : "worse"}`}
      </span>
    </Badge>
  );
}

export function KpiTile({
  label,
  value,
  valueFormat,
  unit,
  delta,
  meter = false,
  pending = false,
  className,
  ...props
}: KpiTileProps) {
  return (
    <div
      data-slot="kpi-tile"
      aria-busy={pending || undefined}
      className={cn(
        "flex min-w-0 items-center gap-3 bg-card px-4 py-3.5 text-card-foreground",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-sm text-muted-foreground">{label}</span>
        <div className="order-first flex min-h-7 flex-wrap items-center gap-x-2 gap-y-1">
          {pending ? (
            <>
              <Skeleton className="h-6 w-14" />
              {delta ? <Skeleton className="h-5 w-14" /> : null}
            </>
          ) : (
            <>
              <MetricValue value={value} format={valueFormat} unit={unit} />
              {delta ? <Delta {...delta} /> : null}
            </>
          )}
        </div>
      </div>
      {meter ? (
        <RingMeter
          label={label}
          value={
            pending
              ? null
              : meter !== true
                ? meter.pct
                : typeof value === "number"
                  ? value
                  : null
          }
          of={meter === true ? undefined : meter.of}
        />
      ) : null}
    </div>
  );
}

const GROUP_COLUMNS = {
  2: "@md:grid-cols-2",
  3: "@xl:grid-cols-3",
  4: "grid-cols-2 @2xl:grid-cols-4",
} as const;

export function KpiGroup({
  columns = 4,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { columns?: keyof typeof GROUP_COLUMNS }) {
  return (
    <div
      data-slot="kpi-group"
      className={cn(
        "@container min-w-0 overflow-hidden rounded-xl border bg-border shadow-sm",
        className,
      )}
      {...props}
    >
      <div className={cn("grid grid-cols-1 gap-px", GROUP_COLUMNS[columns])}>
        {children}
      </div>
    </div>
  );
}
