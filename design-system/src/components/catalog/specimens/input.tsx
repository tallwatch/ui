"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";

const MIN = 8;

const FIELD_CODE = `<Field data-invalid={tooShort || undefined}>
  <FieldLabel htmlFor="password">Password</FieldLabel>
  <Input
    id="password"
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    aria-invalid={tooShort || undefined}
  />
  {tooShort ? (
    <FieldError>Use at least 8 characters.</FieldError>
  ) : (
    <FieldDescription>Visitors enter it once per browser.</FieldDescription>
  )}
</Field>`;

const TYPES_CODE = `<Input type="url" inputMode="url" placeholder="https://www.harborpine.example" />
<Input type="number" min={1} max={120} defaultValue={15} />
<Input type="password" autoComplete="current-password" />
<Input type="file" accept="text/csv" />`;

export default function InputSpecimen() {
  const [password, setPassword] = useState("pine2");
  const tooShort = password.length > 0 && password.length < MIN;
  return (
    <>
      <Playground
        controls={{ size: ["default", "lg"], "aria-invalid": [false, true], readOnly: [false, true], disabled: [false, true] }}
        code={(props) => `import { Input } from "@tallwatch/ui/primitives/input";

<Input${props} aria-label="Monitor name" placeholder="Storefront" />`}
      >
        {(props) => (
          <div className="w-full max-w-xs">
            <Input {...props} aria-label="Monitor name" placeholder="Storefront" />
          </div>
        )}
      </Playground>
      <SpecimenSection title="In a field" note="Type three more characters: the error gives way to the description." code={FIELD_CODE}>
        <div className="w-full max-w-sm">
          <Field data-invalid={tooShort || undefined}>
            <FieldLabel htmlFor="in-password">Password</FieldLabel>
            <Input
              id="in-password"
              type="password"
              autoComplete="off"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={tooShort || undefined}
            />
            {tooShort ? (
              <FieldError>Use at least {MIN} characters.</FieldError>
            ) : (
              <FieldDescription>Visitors enter it once per browser.</FieldDescription>
            )}
          </Field>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Types" note="The type decides which keyboard a phone shows." code={TYPES_CODE}>
        <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
          <Input type="url" inputMode="url" placeholder="https://www.harborpine.example" aria-label="URL" />
          <Input type="number" min={1} max={120} defaultValue={15} aria-label="Timeout in seconds" />
          <Input type="password" defaultValue="pine-and-harbor" autoComplete="off" aria-label="Password" />
          <Input type="file" accept="text/csv" aria-label="CSV file" />
        </div>
      </SpecimenSection>
    </>
  );
}
