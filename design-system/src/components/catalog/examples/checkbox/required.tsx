"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";

export default function ConfirmSaved() {
  const [saved, setSaved] = useState(false);
  const [missing, setMissing] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMissing(!saved);
    if (saved) toast.success("Two-factor sign-in is on");
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full max-w-sm flex-col items-start gap-4"
    >
      <Field orientation="horizontal" data-invalid={missing || undefined}>
        <Checkbox
          id="codes-saved"
          checked={saved}
          onCheckedChange={(on) => {
            setSaved(on);
            setMissing(false);
          }}
          aria-invalid={missing || undefined}
        />
        <FieldContent>
          <FieldLabel htmlFor="codes-saved">
            I have saved my backup codes
          </FieldLabel>
          {missing ? (
            <FieldError>Save the codes and tick this box first.</FieldError>
          ) : null}
        </FieldContent>
      </Field>
      <Button type="submit">Turn on</Button>
    </form>
  );
}
