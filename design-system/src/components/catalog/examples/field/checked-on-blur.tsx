"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";

export default function StatusPageName() {
  const [name, setName] = useState("Harbor & Pine status");
  const [left, setLeft] = useState(false);
  const invalid = left && name.trim() === "";

  return (
    <div className="w-full max-w-sm">
      <Field data-invalid={invalid}>
        <FieldLabel htmlFor="page-name">Status page name</FieldLabel>
        <Input
          id="page-name"
          value={name}
          maxLength={60}
          aria-invalid={invalid}
          onChange={(event) => setName(event.target.value)}
          onBlur={() => setLeft(true)}
        />
        {invalid ? (
          <FieldError>Enter a name for the page.</FieldError>
        ) : (
          <FieldDescription>
            Customers see it at the top of the page.
          </FieldDescription>
        )}
      </Field>
    </div>
  );
}
