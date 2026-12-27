"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";

export default function AddMonitorForm() {
  const [name, setName] = useState("");
  const missing = name.trim() === "";

  function submit(event: FormEvent) {
    event.preventDefault();
    toast.success(`${name} added`);
    setName("");
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-xs flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="new-monitor-name">Monitor name</FieldLabel>
        <Input
          id="new-monitor-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={missing}>
          Add monitor
        </Button>
        {missing ? (
          <p className="text-sm text-muted-foreground">Enter a name first.</p>
        ) : null}
      </div>
    </form>
  );
}
