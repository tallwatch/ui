"use client";

import { Field, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@tallwatch/ui/primitives/input-group";
import { useState } from "react";

const SUBDOMAIN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export default function PageAddress() {
  const [name, setName] = useState("Harbor & Pine");
  const wrong = !SUBDOMAIN.test(name);

  return (
    <div className="w-full max-w-sm">
      <Field data-invalid={wrong || undefined}>
        <FieldLabel htmlFor="page-address">Status page address</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="page-address"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={wrong || undefined}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.status.example</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        {wrong ? (
          <FieldError>
            Use lowercase letters, numbers and single hyphens.
          </FieldError>
        ) : null}
      </Field>
    </div>
  );
}
