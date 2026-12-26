"use client";

import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";
import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const VALUES = [
  { uptime: 99.95, response: 310, checks: 259_200, price: 14.99, change: -12 },
  { uptime: 99.86, response: 1_284, checks: 172_800, price: 24.99, change: 0 },
  { uptime: 100, response: 78, checks: 259_194, price: 0, change: 8 },
] as const;

const CODE = `import { AnimatedNumber } from "@tallwatch/ui/primitives/animated-number";

<AnimatedNumber value={99.95} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} suffix="%" />
<AnimatedNumber value={310} suffix=" ms" />
<AnimatedNumber value={259200} />
<AnimatedNumber value={14.99} prefix="$" format={{ minimumFractionDigits: 2 }} />
<AnimatedNumber value={-12} suffix="%" format={{ signDisplay: "exceptZero" }} />
<AnimatedNumber value={259200} format={{ notation: "compact" }} />`;

export default function AnimatedNumberSpecimen() {
  const [i, setI] = useState(0);
  const v = VALUES[i];
  return (
    <SpecimenSection title="Rolling values" note="Press the button and each digit rolls to its next value. Nothing moves when the page first loads." code={CODE}>
      <div className="flex flex-col items-center gap-6">
        <div className="grid grid-cols-2 justify-items-center gap-x-10 sm:grid-cols-3 gap-y-4 text-3xl font-semibold tracking-tight text-foreground">
          <AnimatedNumber value={v.uptime} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} suffix="%" />
          <AnimatedNumber value={v.response} suffix=" ms" />
          <AnimatedNumber value={v.checks} />
          <AnimatedNumber value={v.price} prefix="$" format={{ minimumFractionDigits: 2 }} />
          <AnimatedNumber value={v.change} suffix="%" format={{ signDisplay: "exceptZero" }} />
          <AnimatedNumber value={v.checks} format={{ notation: "compact" }} />
        </div>
        <Button variant="outline" size="sm" onClick={() => setI((n) => (n + 1) % VALUES.length)}>
          Next values
        </Button>
      </div>
    </SpecimenSection>
  );
}
