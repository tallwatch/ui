"use client";

import { ComboboxTagInput } from "@tallwatch/ui/primitives/combobox";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { useState } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AlertRecipients() {
  const [emails, setEmails] = useState(["oncall@harborpine.example"]);

  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel htmlFor="recipients">Recipient emails</FieldLabel>
        <ComboboxTagInput
          id="recipients"
          value={emails}
          onValueChange={setEmails}
          validate={(email) => EMAIL.test(email)}
          separators={[",", " "]}
          placeholder="priya@harborpine.example"
          hint="Enter, comma or space adds an address"
        />
      </Field>
    </div>
  );
}
