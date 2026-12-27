"use client";

import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Orientation = NonNullable<ComponentProps<typeof StackedBar>["orientation"]>;

const CONTROLS = {
  orientation: keysOf<Orientation>({ horizontal: true, vertical: true }),
  segments: ["5", "1", "0"],
} as const;

const PHASES = [
  { key: "dns", label: "DNS", ms: 11, fill: "bg-chart-1" },
  { key: "connect", label: "Connect", ms: 29, fill: "bg-chart-2" },
  { key: "tls", label: "TLS", ms: 36, fill: "bg-chart-3" },
  { key: "wait", label: "Wait", ms: 92, fill: "bg-chart-4" },
  { key: "download", label: "Download", ms: 12, fill: "bg-chart-5" },
];

const WRAPPER = { horizontal: "w-full max-w-md", vertical: "h-32 w-6" };

const labelFor = (phases: typeof PHASES) =>
  `Checkout API request, ${phases.length ? `${phases.reduce((sum, { ms }) => sum + ms, 0)} ms` : "no data"}`;

const code = (_: string, { orientation, segments }: { orientation: Orientation; segments: string }) => {
  const phases = PHASES.slice(0, Number(segments));
  const rows = phases.map(
    ({ key, label, ms, fill }) => `  { key: "${key}", label: "${label}", ms: ${ms}, fill: "${fill}" },\n`,
  );
  return `import { StackedBar } from "@tallwatch/ui/primitives/stacked-bar";
${phases.length ? `\nconst phases = [\n${rows.join("")}];\n` : ""}
<div className="${WRAPPER[orientation]}">
  <StackedBar${orientation === "vertical" ? '\n    orientation="vertical"' : ""}
    label="${labelFor(phases)}"
    segments={${
      phases.length
        ? `phases.map(({ ms, ...phase }) => ({
      ...phase,
      value: ms,
      display: \`\${ms} ms\`,
    }))`
        : "[]"
    }}
  />
</div>`;
};

export default function StackedBarPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ orientation, segments }) => {
        const phases = PHASES.slice(0, Number(segments));
        return (
          <div className={WRAPPER[orientation]}>
            <StackedBar
              orientation={orientation}
              label={labelFor(phases)}
              segments={phases.map(({ ms, ...phase }) => ({ ...phase, value: ms, display: `${ms} ms` }))}
            />
          </div>
        );
      }}
    </Playground>
  );
}
