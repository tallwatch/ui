"use client";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { Textarea } from "@tallwatch/ui/primitives/textarea";

export default function MonitorDetails() {
  return (
    <FieldSet layout="aside">
      <FieldLegend>What to check</FieldLegend>
      <FieldDescription>
        The address we call, and how it is named in alerts.
      </FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="monitor-name">Name</FieldLabel>
          <Input id="monitor-name" defaultValue="Checkout API" />
        </Field>
        <Field>
          <FieldLabel htmlFor="monitor-url">URL</FieldLabel>
          <Input
            id="monitor-url"
            type="url"
            defaultValue="https://api.harborpine.example/checkout"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="monitor-notes">Notes</FieldLabel>
          <Textarea id="monitor-notes" />
          <FieldDescription>
            Shown to whoever is on call when an alert goes out.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
