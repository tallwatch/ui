"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";

const MIN = 8;

export default function PagePassword() {
  const [password, setPassword] = useState("");
  const [left, setLeft] = useState(false);
  const wrong = left && password.length < MIN;

  return (
    <div className="w-full max-w-sm">
      <Field data-invalid={wrong || undefined}>
        <FieldLabel htmlFor="page-password">Status page password</FieldLabel>
        <Input
          id="page-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setLeft(password.length > 0)}
          aria-invalid={wrong || undefined}
        />
        {wrong ? (
          <FieldError>Use at least {MIN} characters.</FieldError>
        ) : (
          <FieldDescription>At least {MIN} characters.</FieldDescription>
        )}
      </Field>
    </div>
  );
}
