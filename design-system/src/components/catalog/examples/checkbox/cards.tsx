"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@tallwatch/ui/primitives/field";
import { useState } from "react";

const SCOPES = [
  { value: "read", title: "Read", text: "List monitors and incidents." },
  {
    value: "write",
    title: "Write",
    text: "Change monitors and resolve incidents.",
  },
];

export default function ApiKeyScopes() {
  const [picked, setPicked] = useState(["read"]);

  const toggle = (scope: string, on: boolean) =>
    setPicked(on ? [...picked, scope] : picked.filter((s) => s !== scope));

  return (
    <div className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend variant="label">What this API key can do</FieldLegend>
        <div className="grid gap-2">
          {SCOPES.map(({ value, title, text }) => (
            <FieldLabel key={value}>
              <Field orientation="horizontal">
                <Checkbox
                  checked={picked.includes(value)}
                  onCheckedChange={(on) => toggle(value, on)}
                />
                <FieldContent>
                  <FieldTitle>{title}</FieldTitle>
                  <FieldDescription>{text}</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </div>
      </FieldSet>
    </div>
  );
}
