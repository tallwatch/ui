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

const HISTORY = [
  { value: "30", title: "30 days", text: "Included in your plan." },
  { value: "365", title: "One year", text: "Needs Pro.", locked: true },
];

export default function CheckHistory() {
  return (
    <div className="w-full max-w-sm">
      <RadioGroup aria-label="Check history" defaultValue="30">
        {HISTORY.map(({ value, title, text, locked }) => (
          <FieldLabel key={value}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{title}</FieldTitle>
                <FieldDescription>{text}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={value} disabled={locked} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </div>
  );
}
