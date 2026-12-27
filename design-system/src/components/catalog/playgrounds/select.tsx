"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";
import { type ComponentProps, useState } from "react";
import { keysOf, REGION_OPTIONS } from "../fixtures";
import { Playground } from "../playground";

type TriggerProps = ComponentProps<typeof SelectTrigger>;

const CONTROLS = {
  variant: keysOf<NonNullable<TriggerProps["variant"]>>({ outline: true, secondary: true }),
  size: keysOf<NonNullable<TriggerProps["size"]>>({ default: true, sm: true }),
  width: keysOf<NonNullable<TriggerProps["width"]>>({ auto: true, full: true }),
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

const code = (props: string) => `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";

<Select items={regions} value={region} onValueChange={setRegion}>
  <SelectTrigger${props} aria-label="Region">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {regions.map(({ value, label }) => (
      <SelectItem key={value} value={value}>{label}</SelectItem>
    ))}
  </SelectContent>
</Select>`;

export default function SelectPlayground() {
  const [region, setRegion] = useState<string | null>("fra1");
  return (
    <Playground controls={CONTROLS} defaults={{ variant: "outline", width: "auto" }} code={code}>
      {(props) => (
        <div className="flex w-full max-w-xs justify-center">
          <Select items={REGION_OPTIONS} value={region} onValueChange={setRegion}>
            <SelectTrigger {...props} aria-label="Region">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {REGION_OPTIONS.map(({ value, label }) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </Playground>
  );
}
