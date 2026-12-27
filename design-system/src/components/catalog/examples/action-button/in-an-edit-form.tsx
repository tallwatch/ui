"use client";

import {
  ActionButton,
  type ActionState,
} from "@tallwatch/ui/primitives/action-button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { type FormEvent, useState } from "react";

// Stands in for your own request.
const save = (_name: string) => new Promise((done) => setTimeout(done, 1200));

export default function RenameMonitor() {
  const [saved, setSaved] = useState("Storefront");
  const [name, setName] = useState(saved);
  const [state, setState] = useState<ActionState>("idle");
  const empty = name.trim() === "";

  async function submit(event: FormEvent) {
    event.preventDefault();
    setState("pending");
    await save(name);
    setSaved(name);
    setState("success");
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-xs flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="monitor-name">Monitor name</FieldLabel>
        <Input
          id="monitor-name"
          value={name}
          readOnly={state === "pending"}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <div className="flex items-center gap-3">
        <ActionButton
          type="submit"
          disabled={empty || name === saved}
          focusableWhenDisabled
          state={state}
          pendingLabel="Saving"
          successLabel="Saved"
          errorLabel="Not saved"
        >
          Save changes
        </ActionButton>
        {empty ? (
          <p className="text-sm text-muted-foreground">Enter a name.</p>
        ) : null}
      </div>
    </form>
  );
}
