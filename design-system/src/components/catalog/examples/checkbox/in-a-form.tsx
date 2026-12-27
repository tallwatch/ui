"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { useState } from "react";

export default function CheckOptions() {
  const [redirects, setRedirects] = useState(true);

  return (
    <div className="w-full max-w-sm">
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox
            id="redirects"
            checked={redirects}
            onCheckedChange={setRedirects}
          />
          <FieldContent>
            <FieldLabel htmlFor="redirects">Follow redirects</FieldLabel>
            <FieldDescription>
              When off, a redirect counts as the answer.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="certificate" disabled />
          <FieldContent>
            <FieldLabel htmlFor="certificate">
              Warn before the certificate expires
            </FieldLabel>
            <FieldDescription>Only for https addresses.</FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </div>
  );
}
