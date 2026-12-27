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
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { useState } from "react";

const ZONES = [
  { value: "America/Los_Angeles", label: "Los Angeles", also: "PST PDT" },
  { value: "America/New_York", label: "New York", also: "EST EDT" },
  { value: "America/Sao_Paulo", label: "Sao Paulo", also: "BRT" },
  { value: "Europe/London", label: "London", also: "GMT BST" },
  { value: "Europe/Berlin", label: "Berlin", also: "CET CEST" },
  { value: "Asia/Kolkata", label: "Kolkata", also: "IST Calcutta" },
  { value: "Asia/Singapore", label: "Singapore", also: "SGT" },
  { value: "Australia/Sydney", label: "Sydney", also: "AEST AEDT" },
];

type Zone = (typeof ZONES)[number];

const search = (query: string) =>
  ZONES.filter(({ value, label, also }) =>
    `${value} ${label} ${also}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

export default function TimeZone() {
  const [zone, setZone] = useState<Zone | null>(null);
  const [query, setQuery] = useState("");
  const found = search(query);

  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="time-zone">Time zone</FieldLabel>
        <Combobox
          autoHighlight
          items={ZONES}
          filteredItems={found}
          value={zone}
          onValueChange={setZone}
          inputValue={query}
          onInputValueChange={setQuery}
        >
          <ComboboxTrigger id="time-zone">
            <span className="truncate">
              <ComboboxValue placeholder="Select a time zone" />
            </span>
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput
              placeholder="City or abbreviation"
              aria-label="Search time zones"
            />
            <ComboboxEmpty>No time zone matches.</ComboboxEmpty>
            <ComboboxList>
              {found.map((option) => (
                <ComboboxItem key={option.value} value={option}>
                  {option.label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}
