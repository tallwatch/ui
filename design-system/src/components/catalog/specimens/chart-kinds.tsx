import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tallwatch/ui/primitives/chart";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, responseMs } from "./fixtures";

const PHASES = {
  dns: { label: "DNS", color: "var(--chart-1)" },
  connect: { label: "Connect", color: "var(--chart-2)" },
  tls: { label: "TLS", color: "var(--chart-3)" },
  ttfb: { label: "TTFB", color: "var(--chart-4)" },
  transfer: { label: "Transfer", color: "var(--chart-5)" },
} satisfies ChartConfig;

// The Storefront from Frankfurt, which usually answers in 180 ms.
const TIMINGS = Array.from({ length: 30 }, (_, i) => ({
  time: `09:${String(i * 2).padStart(2, "0")}`,
  dns: responseMs(11, i),
  connect: responseMs(29, i + 100),
  tls: responseMs(36, i + 200),
  ttfb: responseMs(92, i + 300),
  transfer: responseMs(12, i + 400),
}));

const KINDS = {
  http: { label: "Website", color: "var(--chart-1)" },
  heartbeat: { label: "Cron job or heartbeat", color: "var(--chart-2)" },
  tcp: { label: "Port", color: "var(--chart-3)" },
  dns: { label: "DNS record", color: "var(--chart-4)" },
} satisfies ChartConfig;
const SHARE = keysOf(KINDS).map((kind, i) => ({ kind, monitors: [17, 5, 4, 2][i] }));

const AREA_CODE = `<ChartContainer config={phases} height="md">
  <AreaChart data={rows}>
    <XAxis dataKey="time" />
    <YAxis unit=" ms" />
    <ChartTooltip content={<ChartTooltipContent labelFormatter={(time) => \`Today, \${time}\`} />} />
    <ChartLegend content={<ChartLegendContent />} />
    {Object.keys(phases).map((key) => (
      <Area key={key} dataKey={key} stackId="phases" stroke={\`var(--color-\${key})\`} fill={\`var(--color-\${key})\`} />
    ))}
  </AreaChart>
</ChartContainer>`;

const PIE_CODE = `<ChartContainer config={kinds} height="md">
  <PieChart>
    <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="kind" />} />
    <Pie data={rows} dataKey="monitors" nameKey="kind" innerRadius={48}>
      {rows.map((r) => <Cell key={r.kind} fill={\`var(--color-\${r.kind})\`} />)}
    </Pie>
    <ChartLegend content={<ChartLegendContent nameKey="kind" />} />
  </PieChart>
</ChartContainer>`;

export function ChartKindSections() {
  return (
    <>
      <SpecimenSection title="Stacked areas" note="The five chart colors in order, one for each phase of a request." align="stretch" code={AREA_CODE}>
        <ChartContainer config={PHASES} height="md">
          <AreaChart data={TIMINGS}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="time" tickLine={false} axisLine={false} minTickGap={24} />
            <YAxis tickLine={false} axisLine={false} unit=" ms" />
            <ChartTooltip content={<ChartTooltipContent labelFormatter={(time) => `Today, ${time}`} />} />
            <ChartLegend content={<ChartLegendContent />} />
            {keysOf(PHASES).map((key) => (
              <Area
                key={key}
                dataKey={key}
                stackId="phases"
                stroke={`var(--color-${key})`}
                fill={`var(--color-${key})`}
                fillOpacity={0.25}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ChartContainer>
      </SpecimenSection>
      <SpecimenSection title="Share of a whole" note="28 monitors by type. Use it for a few parts of one total, when the split matters more than the exact values." align="stretch" code={PIE_CODE}>
        <ChartContainer config={KINDS} height="md">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="kind" />} />
            <Pie data={SHARE} dataKey="monitors" nameKey="kind" innerRadius={48} paddingAngle={2} cornerRadius={4} isAnimationActive={false}>
              {SHARE.map((row) => <Cell key={row.kind} fill={`var(--color-${row.kind})`} />)}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="kind" />} />
          </PieChart>
        </ChartContainer>
      </SpecimenSection>
    </>
  );
}
