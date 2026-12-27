"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import { useState } from "react";

const MAX = 500;

export default function IncidentNote() {
  const [note, setNote] = useState(
    "Checkout API timed out after a deploy. Priya Nair rolled it back.",
  );

  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel htmlFor="incident-note">What happened</FieldLabel>
        <Textarea
          id="incident-note"
          size="md"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={MAX}
        />
        <FieldDescription>
          {note.length} of {MAX} characters. Only your team sees this.
        </FieldDescription>
      </Field>
    </div>
  );
}
