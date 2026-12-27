"use client";

import { AnimatedNumber, type AnimatedNumberFormat } from "@tallwatch/ui/primitives/animated-number";
import { Playground } from "../playground";

const CONTROLS = {
  value: ["1204", "48210", "259200"],
  format: ["default", "compact", "currency"],
  suffix: [false, true],
} as const;

const FORMATS: Record<(typeof CONTROLS.format)[number], { format?: AnimatedNumberFormat; code: string }> = {
  default: { code: "" },
  compact: { format: { notation: "compact" }, code: '{ notation: "compact" }' },
  currency: { format: { style: "currency", currency: "USD" }, code: '{ style: "currency", currency: "USD" }' },
};

export default function AnimatedNumberPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { value, format, suffix }) => `import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";

<AnimatedNumber
  value={${value}}${format === "default" ? "" : `\n  format={${FORMATS[format].code}}`}${suffix ? '\n  suffix=" today"' : ""}
/>`}
    >
      {({ value, format, suffix }) => (
        <p className="text-2xl sm:text-3xl font-semibold">
          <AnimatedNumber
            value={Number(value)}
            format={FORMATS[format].format}
            suffix={suffix ? " today" : undefined}
          />
        </p>
      )}
    </Playground>
  );
}
