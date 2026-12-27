"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@tallwatch/ui/primitives/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { useState } from "react";

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];

export default function OnCallPeople() {
  const [person, setPerson] = useState<string | null>(null);
  const missing = person === null;

  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Field data-invalid={missing}>
        <FieldLabel htmlFor="on-call">On call</FieldLabel>
        <Combobox
          autoHighlight
          items={PEOPLE}
          value={person}
          onValueChange={setPerson}
        >
          <ComboboxTrigger id="on-call" aria-invalid={missing}>
            <span className="truncate">
              <ComboboxValue placeholder="Select a person" />
            </span>
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search people" />
            <ComboboxEmpty>Nobody matches.</ComboboxEmpty>
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  {name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        {missing ? <FieldError>Pick who is on call.</FieldError> : null}
      </Field>
      <Field>
        <FieldLabel htmlFor="backup">Backup</FieldLabel>
        <Combobox items={[]} disabled>
          <ComboboxTrigger id="backup">No backup</ComboboxTrigger>
        </Combobox>
        <FieldDescription>Add a second person first.</FieldDescription>
      </Field>
    </div>
  );
}
