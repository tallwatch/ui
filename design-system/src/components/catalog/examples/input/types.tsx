"use client";

import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";

export default function InputTypes() {
  return (
    <div className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="type-url">Address</FieldLabel>
        <Input id="type-url" type="url" placeholder="https://shop.example" />
      </Field>
      <Field>
        <FieldLabel htmlFor="type-number">
          Failed checks before an alert
        </FieldLabel>
        <Input
          id="type-number"
          type="number"
          min={1}
          max={10}
          defaultValue={2}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="type-time">Quiet hours start</FieldLabel>
        <Input id="type-time" type="time" defaultValue="22:00" />
      </Field>
      <Field>
        <FieldLabel htmlFor="type-file">Monitors to import</FieldLabel>
        <Input id="type-file" type="file" accept=".csv" />
      </Field>
    </div>
  );
}
