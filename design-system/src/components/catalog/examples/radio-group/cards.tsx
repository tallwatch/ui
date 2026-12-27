"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@tallwatch/ui/primitives/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@tallwatch/ui/primitives/radio-group";
import { useState } from "react";

const CYCLES = [
  { value: "year", title: "Yearly", price: "$144 a year" },
  { value: "month", title: "Monthly", price: "$15 a month" },
];

export default function BillingCycle() {
  const [cycle, setCycle] = useState("year");

  return (
    <div className="w-full max-w-md">
      <RadioGroup
        layout="columns"
        aria-label="Billing cycle"
        value={cycle}
        onValueChange={setCycle}
      >
        {CYCLES.map(({ value, title, price }) => (
          <FieldLabel key={value}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{title}</FieldTitle>
                <FieldDescription>{price}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={value} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </div>
  );
}
