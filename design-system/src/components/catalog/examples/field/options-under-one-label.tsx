"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@tallwatch/ui/primitives/field";

const OPTIONS = [
  { id: "follow-redirects", label: "Follow redirects" },
  { id: "warn-certificate", label: "Warn before the certificate expires" },
  { id: "save-screenshot", label: "Save a screenshot when it goes down" },
];

export default function CheckOptions() {
  return (
    <FieldSet>
      <FieldLegend variant="label">Check options</FieldLegend>
      {OPTIONS.map(({ id, label }) => (
        <Field key={id} orientation="horizontal">
          <Checkbox id={id} defaultChecked={id !== "save-screenshot"} />
          <FieldLabel htmlFor={id} weight="normal">
            {label}
          </FieldLabel>
        </Field>
      ))}
    </FieldSet>
  );
}
