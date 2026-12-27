"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@tallwatch/ui/primitives/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@tallwatch/ui/primitives/radio-group";
import { useState } from "react";

const AUDIENCES = [
  {
    value: "public",
    label: "Anyone",
    text: "Search engines can list the page.",
  },
  {
    value: "password",
    label: "People with the password",
    text: "Visitors enter it once per browser.",
  },
  {
    value: "team",
    label: "Only your team",
    text: "Members sign in to see it.",
  },
];

export default function PageAudience() {
  const [audience, setAudience] = useState("public");

  return (
    <div className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend id="audience" variant="label">
          Who can open the status page
        </FieldLegend>
        <RadioGroup
          aria-labelledby="audience"
          value={audience}
          onValueChange={setAudience}
        >
          {AUDIENCES.map(({ value, label, text }) => (
            <Field key={value} orientation="horizontal">
              <RadioGroupItem id={`audience-${value}`} value={value} />
              <FieldContent>
                <FieldLabel htmlFor={`audience-${value}`}>{label}</FieldLabel>
                <FieldDescription>{text}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
    </div>
  );
}
