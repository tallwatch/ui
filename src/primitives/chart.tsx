import * as React from "react"
import { cn } from "@tallwatch/ui/lib/cn"
import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number"
import * as RechartsPrimitive from "recharts"
import type { TooltipValueType } from "recharts"

const INITIAL_DIMENSION = { width: 320, height: 200 } as const
type TooltipNameType = number | string

export type ChartConfig = Record<string, { label?: React.ReactNode; color?: string }>

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error("useChart must be used within a <ChartContainer />")
  return context
}

function ChartContainer({
  className,
  children,
  config,
  height,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  height?: "fill" | "sm" | "md" | "lg"
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
}) {
  const chartId = `chart-${React.useId().replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        data-height={height}
        className={cn(
          "flex aspect-video justify-center text-xs data-[height]:aspect-auto data-[height]:w-full data-[height=fill]:h-full data-[height=sm]:h-48 data-[height=md]:h-64 data-[height=lg]:h-72 [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-accent [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-accent [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden [&_.recharts-surface:focus-visible]:rounded-md [&_.recharts-surface:focus-visible]:ring-2 [&_.recharts-surface:focus-visible]:ring-ring/50 [&_.recharts-surface:focus-visible]:ring-inset",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer initialDimension={INITIAL_DIMENSION}>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const vars = Object.entries(config)
    .filter(([, item]) => item.color)
    .map(([key, item]) => `  --color-${key}: ${item.color};`)

  if (!vars.length) return null

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `[data-chart=${id}] {\n${vars.join("\n")}\n}`,
      }}
    />
  )
}

function ChartBar(props: React.ComponentProps<typeof RechartsPrimitive.Bar>) {
  return <RechartsPrimitive.Bar maxBarSize={20} {...props} shape={(shape: RechartsPrimitive.BarShapeProps) => <ChartBarShape {...shape} />} />
}

function ChartBarShape(props: RechartsPrimitive.BarShapeProps) {
  const active = RechartsPrimitive.useActiveTooltipDataPoints()
  const dimmed = !!active?.length && !active.includes(props.payload)
  return (
    <g style={{ opacity: dimmed ? 0.45 : 1 }} className="transition-opacity duration-120 ease-out">
      <RechartsPrimitive.Rectangle {...props} />
    </g>
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  hideLabel = false,
  label,
  labelFormatter,
  formatter,
  nameKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> & {
    hideLabel?: boolean
    nameKey?: string
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      TooltipNameType
    >,
    "accessibilityLayer"
  >) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) return null

    const [item] = payload
    const key = `${item?.dataKey ?? item?.name ?? "value"}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      typeof label === "string"
        ? (config[label]?.label ?? label)
        : itemConfig?.label

    if (labelFormatter) {
      return <div className="font-medium">{labelFormatter(value, payload)}</div>
    }

    return value ? <div className="font-medium">{value}</div> : null
  }, [label, labelFormatter, payload, hideLabel, config])

  if (!active || !payload?.length) return null

  return (
    <div className="grid min-w-32 items-start gap-1.5 rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs shadow-md">
      {tooltipLabel}
      <div className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = item.payload?.fill ?? item.color

            return (
              <div key={index} className="flex w-full flex-wrap items-center gap-2">
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    <div
                      className="size-2.5 shrink-0 rounded-[2px] bg-(--color-bg)"
                      style={{ "--color-bg": indicatorColor } as React.CSSProperties}
                    />
                    <div className="flex flex-1 items-center justify-between gap-4 leading-none">
                      <span className="text-muted-foreground">
                        {itemConfig?.label ?? item.name}
                      </span>
                      {item.value != null && (
                        <span className="font-medium text-foreground tabular-nums">
                          {typeof item.value === "number" ? (
                            <AnimatedNumber value={item.value} />
                          ) : (
                            String(item.value)
                          )}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

function ChartLegend(props: RechartsPrimitive.LegendProps) {
  return <RechartsPrimitive.Legend itemSorter={null} {...props} />
}

function ChartLegendContent({
  payload,
  nameKey,
}: Pick<RechartsPrimitive.DefaultLegendContentProps, "payload"> & {
  nameKey?: string
}) {
  const { config } = useChart()

  if (!payload?.length) return null

  return (
    <div className="flex items-center justify-center gap-4 pt-3">
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div key={index} className="flex items-center gap-1.5">
              <div className="h-2 w-2 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color }} />
              {itemConfig?.label}
            </div>
          )
        })}
    </div>
  )
}

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }
  const outer = payload as Record<string, unknown>
  const inner =
    typeof outer.payload === "object" && outer.payload !== null
      ? (outer.payload as Record<string, unknown>)
      : undefined
  const named = typeof outer[key] === "string" ? outer[key] : inner?.[key]
  const configLabelKey = typeof named === "string" ? named : key

  return configLabelKey in config ? config[configLabelKey] : config[key]
}

export {
  ChartBar,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
}
