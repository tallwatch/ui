"use client";

import { Field, FieldGroup, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";
import type { ComponentProps } from "react";
import { keysOf, REGION_OPTIONS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  orientation: keysOf<NonNullable<ComponentProps<typeof Field>["orientation"]>>({
    vertical: true,
    horizontal: true,
    responsive: true,
  }),
  "data-invalid": [false, true],
} as const;

export default function FieldPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      defaults={{ orientation: "vertical" }}
      code={(props, values) => `import { Field, FieldGroup, FieldLabel } from "@tallwatch/ui/primitives/field";

<FieldGroup>
  <Field${props}>
    <FieldLabel htmlFor="region">Region</FieldLabel>
    <Select items={regions} value={region} onValueChange={setRegion}>
      <SelectTrigger id="region"${values["data-invalid"] ? " aria-invalid" : ""}>
        <SelectValue />
      </SelectTrigger>
      {/* the options */}
    </Select>
  </Field>
</FieldGroup>`}
    >
      {(props) => (
        <div className="w-full max-w-lg">
          <FieldGroup>
            <Field {...props}>
              <FieldLabel htmlFor="playground-region">Region</FieldLabel>
              <Select items={REGION_OPTIONS} defaultValue="fra1">
                <SelectTrigger id="playground-region" aria-invalid={props["data-invalid"]}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REGION_OPTIONS.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </div>
      )}
    </Playground>
  );
}
