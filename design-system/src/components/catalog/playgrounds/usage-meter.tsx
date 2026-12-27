"use client";

import { InlineMeter, RingMeter, UsageMeter } from "@tallwatch/ui/primitives/usage-meter";
import { Playground } from "../playground";

const CONTROLS = {
  kind: ["bar", "inline", "ring"],
  value: ["28", "82", "100"],
} as const;

type Values = { kind: "bar" | "inline" | "ring"; value: string };

const PARTS = { bar: "UsageMeter", inline: "InlineMeter", ring: "RingMeter" };

const JSX = {
  bar: (value: string) => `<UsageMeter
  label="Pro plan"
  value={${value}}
  max={100}
  unit="monitors"
/>`,
  inline: (value: string) => `<p className="flex items-center gap-4 text-sm">
  shop-db
  <InlineMeter label="shop-db memory" value={${value}} />
</p>`,
  ring: (value: string) => `<div className="flex items-center gap-3 text-sm">
  <RingMeter label="Memory" value={${value}} />
  <div>
    <div className="font-medium tabular-nums">${value}%</div>
    <div className="text-muted-foreground">Memory</div>
  </div>
</div>`,
};

const code = (_: string, { kind, value }: Values) => `import { ${PARTS[kind]} } from "@tallwatch/ui/primitives/usage-meter";

${JSX[kind](value)}`;

function Meter({ kind, value }: Values) {
  if (kind === "bar") {
    return (
      <div className="w-full max-w-md">
        <UsageMeter label="Pro plan" value={Number(value)} max={100} unit="monitors" />
      </div>
    );
  }
  if (kind === "inline") {
    return (
      <p className="flex items-center gap-4 text-sm">
        shop-db
        <InlineMeter label="shop-db memory" value={Number(value)} />
      </p>
    );
  }
  return (
    <div className="flex items-center gap-3 text-sm">
      <RingMeter label="Memory" value={Number(value)} />
      <div>
        <div className="font-medium tabular-nums">{value}%</div>
        <div className="text-muted-foreground">Memory</div>
      </div>
    </div>
  );
}

export default function UsageMeterPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(values) => <Meter {...values} />}
    </Playground>
  );
}
