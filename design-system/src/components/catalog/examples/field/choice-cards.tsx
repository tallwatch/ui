"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@tallwatch/ui/primitives/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@tallwatch/ui/primitives/radio-group";
import { useState } from "react";

const CHOICES = [
  {
    value: "draft",
    title: "Save a draft",
    detail: "Someone reads it before customers do.",
  },
  {
    value: "publish",
    title: "Publish right away",
    detail: "Customers see it as soon as an incident opens.",
  },
];

export default function WhenAnIncidentOpens() {
  const [choice, setChoice] = useState("draft");

  return (
    <div className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend variant="label">When an incident opens</FieldLegend>
        <RadioGroup
          aria-label="When an incident opens"
          value={choice}
          onValueChange={setChoice}
        >
          {CHOICES.map(({ value, title, detail }) => (
            <FieldLabel key={value}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>{title}</FieldTitle>
                  <FieldDescription>{detail}</FieldDescription>
                </FieldContent>
                <RadioGroupItem value={value} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>
    </div>
  );
}
