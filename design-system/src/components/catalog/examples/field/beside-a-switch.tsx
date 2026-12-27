"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Switch } from "@tallwatch/ui/primitives/switch";

export default function WeeklyReport() {
  return (
    <div className="w-full max-w-lg">
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="weekly-email">Weekly report</FieldLabel>
            <FieldDescription>
              An email every Monday with uptime and incidents.
            </FieldDescription>
          </FieldContent>
          <div>
            <Switch id="weekly-email" defaultChecked />
          </div>
        </Field>
      </FieldGroup>
    </div>
  );
}
