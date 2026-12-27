"use client";

import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import { Field, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { type FormEvent, useState } from "react";

// Stands in for your request. Storefront is taken, any other name is free.
const rename = (name: string) =>
  new Promise<boolean>((resolve) =>
    setTimeout(() => resolve(name.trim() !== "Storefront"), 1200),
  );

export default function RenameMonitor() {
  const [name, setName] = useState("Storefront");
  const [state, setState] = useState<"idle" | "pending" | "success">("idle");
  const [taken, setTaken] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setTaken(false);
    setState("pending");
    const free = await rename(name);
    setTaken(!free);
    setState(free ? "success" : "idle");
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full max-w-sm flex-col items-start gap-4"
    >
      <Field data-invalid={taken || undefined}>
        <FieldLabel htmlFor="new-name">New name</FieldLabel>
        <Input
          id="new-name"
          required
          value={name}
          readOnly={state === "pending"}
          onChange={(e) => {
            setName(e.target.value);
            setTaken(false);
          }}
          aria-invalid={taken || undefined}
        />
        {taken ? <FieldError>This name is already taken.</FieldError> : null}
      </Field>
      <ActionButton
        type="submit"
        state={state}
        pendingLabel="Renaming"
        successLabel="Renamed"
        errorLabel="Try again"
      >
        Rename
      </ActionButton>
    </form>
  );
}
