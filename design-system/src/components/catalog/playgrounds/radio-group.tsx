"use client";

import { Label } from "@tallwatch/ui/primitives/label";
import { RadioGroup, RadioGroupItem } from "@tallwatch/ui/primitives/radio-group";
import { type ComponentProps, useState } from "react";
import { keysOf, REGION_OPTIONS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  layout: keysOf<NonNullable<ComponentProps<typeof RadioGroup>["layout"]>>({ stack: true, columns: true }),
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Label } from "@tallwatch/ui/primitives/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@tallwatch/ui/primitives/radio-group";

<RadioGroup${props}
  aria-label="Region"
  value={region}
  onValueChange={setRegion}
>
  {regions.map(({ value, label }) => (
    <div key={value} className="flex items-center gap-2">
      <RadioGroupItem id={value} value={value} />
      <Label htmlFor={value}>{label}</Label>
    </div>
  ))}
</RadioGroup>`;

export default function RadioGroupPlayground() {
  const [region, setRegion] = useState("fra1");
  return (
    <Playground controls={CONTROLS} defaults={{ layout: "stack" }} code={code}>
      {(props) => (
        <div className="w-full max-w-64">
          <RadioGroup {...props} aria-label="Region" value={region} onValueChange={setRegion}>
            {REGION_OPTIONS.map(({ value, label }) => (
              <div key={value} className="flex items-center gap-2">
                <RadioGroupItem id={`play-${value}`} value={value} />
                <Label htmlFor={`play-${value}`}>{label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}
    </Playground>
  );
}
