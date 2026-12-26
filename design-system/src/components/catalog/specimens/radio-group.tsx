"use client";

import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@tallwatch/ui/primitives/field";
import { Label } from "@tallwatch/ui/primitives/label";
import { RadioGroup, RadioGroupItem } from "@tallwatch/ui/primitives/radio-group";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, REGION_OPTIONS } from "./fixtures";

const LAYOUTS = keysOf<NonNullable<ComponentProps<typeof RadioGroup>["layout"]>>({ stack: true, columns: true, wrap: true });
const PLANS = [
  { value: "monthly", label: "Monthly", detail: "$14.99, billed every month" },
  { value: "annual", label: "Annual", detail: "$143.88, billed once a year" },
];
const SWATCHES = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"];

const CARDS_CODE = `<RadioGroup value={cadence} onValueChange={setCadence} aria-label="Billing cadence">
  <FieldLabel>
    <Field orientation="horizontal">
      <FieldContent>
        <FieldTitle>Monthly</FieldTitle>
        <FieldDescription>$14.99, billed every month</FieldDescription>
      </FieldContent>
      <RadioGroupItem value="monthly" />
    </Field>
  </FieldLabel>
</RadioGroup>`;

const SWATCH_CODE = `<RadioGroup layout="wrap" aria-label="Series color" value={color} onValueChange={setColor}>
  <RadioGroupItem value="chart-1" variant="swatch" swatch="var(--chart-1)" aria-label="Chart 1" />
</RadioGroup>`;

export default function RadioGroupSpecimen() {
  return (
    <>
      <Playground
        controls={{ layout: LAYOUTS, disabled: [false, true] }}
        defaults={{ layout: "stack" }}
        code={(props) => `import { Label } from "@tallwatch/ui/primitives/label";
import { RadioGroup, RadioGroupItem } from "@tallwatch/ui/primitives/radio-group";

<RadioGroup${props} value={region} onValueChange={setRegion} aria-label="Region">
  {regions.map((region) => (
    <div key={region.value} className="flex items-center gap-2">
      <RadioGroupItem id={region.value} value={region.value} />
      <Label htmlFor={region.value}>{region.label}</Label>
    </div>
  ))}
</RadioGroup>`}
      >
        {(props) => (
          <div className="w-full max-w-64">
            <RadioGroup {...props} defaultValue="fra1" aria-label="Region">
              {REGION_OPTIONS.map(({ value, label }) => (
                <div key={value} className="flex items-center gap-2">
                  <RadioGroupItem id={`rg-${value}`} value={value} />
                  <Label htmlFor={`rg-${value}`}>{label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}
      </Playground>
      <SpecimenSection title="Cards" note="Wrap each field in a label and it becomes a card. The picked one is tinted." code={CARDS_CODE}>
        <div className="w-full max-w-md">
          <RadioGroup defaultValue="annual" aria-label="Billing cadence">
            <div className="grid gap-3 sm:grid-cols-2">
              {PLANS.map((plan) => (
                <FieldLabel key={plan.value}>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>{plan.label}</FieldTitle>
                      <FieldDescription>{plan.detail}</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value={plan.value} />
                  </Field>
                </FieldLabel>
              ))}
            </div>
          </RadioGroup>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Color swatches" note="For a set of colors, where the color is the option." code={SWATCH_CODE}>
        <RadioGroup layout="wrap" aria-label="Series color" defaultValue="chart-1">
          {SWATCHES.map((id) => (
            <RadioGroupItem key={id} value={id} variant="swatch" swatch={`var(--${id})`} aria-label={id.replace("chart-", "Chart ")} />
          ))}
        </RadioGroup>
      </SpecimenSection>
    </>
  );
}
