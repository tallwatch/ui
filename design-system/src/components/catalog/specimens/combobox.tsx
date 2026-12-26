"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTagInput,
  ComboboxTrigger,
  ComboboxValue,
} from "@tallwatch/ui/primitives/combobox";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { MONITORS, PEOPLE } from "./fixtures";

const SCHEDULES = ["Primary on-call", "Backup on-call"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MULTI_CODE = `<Combobox multiple autoHighlight items={monitors} value={picked} onValueChange={setPicked}>
  <ComboboxChips>
    <ComboboxValue>
      {picked.map((name) => <ComboboxChip key={name}>{name}</ComboboxChip>)}
    </ComboboxValue>
    <ComboboxChipsInput placeholder="Add monitors" aria-label="Monitors" />
  </ComboboxChips>
  <ComboboxContent>
    <ComboboxEmpty>No monitors match.</ComboboxEmpty>
    <ComboboxList>
      {monitors.map((name) => <ComboboxItem key={name} value={name}>{name}</ComboboxItem>)}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`;

const TAG_CODE = `<Field>
  <FieldLabel htmlFor="to">Recipient emails</FieldLabel>
  <ComboboxTagInput
    id="to"
    value={to}
    onValueChange={setTo}
    validate={(candidate) => EMAIL.test(candidate)}
    separators={[",", " "]}
    placeholder="oncall@example.com"
    hint="Enter or comma adds an address"
  />
</Field>`;

const options = (names: readonly string[]) =>
  names.map((name) => (
    <ComboboxItem key={name} value={name}>
      <span className="truncate">{name}</span>
    </ComboboxItem>
  ));

export default function ComboboxSpecimen() {
  const [person, setPerson] = useState<string | null>(PEOPLE[1]);
  const [picked, setPicked] = useState<string[]>([MONITORS[0], MONITORS[2]]);
  const [to, setTo] = useState<string[]>(["oncall@harborpine.example"]);
  return (
    <>
      <Playground
        controls={{ "aria-invalid": [false, true], disabled: [false, true] }}
        code={(_, values) => `import {
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput,
  ComboboxItem, ComboboxLabel, ComboboxList, ComboboxTrigger,
} from "@tallwatch/ui/primitives/combobox";

<Combobox items={people} value={person} onValueChange={setPerson}${values.disabled ? " disabled" : ""}>
  <ComboboxTrigger aria-label="Notify"${values["aria-invalid"] ? " aria-invalid" : ""}>
    <span className="truncate">{person}</span>
  </ComboboxTrigger>
  <ComboboxContent>
    <ComboboxInput placeholder="Search people or schedules" />
    <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
    <ComboboxList>
      <ComboboxGroup>
        <ComboboxLabel>Team members</ComboboxLabel>
        {people.map((name) => <ComboboxItem key={name} value={name}>{name}</ComboboxItem>)}
      </ComboboxGroup>
      {/* a separator, then the schedules */}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`}
      >
        {({ disabled, ...trigger }) => (
          <div className="w-full max-w-xs">
            <Combobox items={[...PEOPLE, ...SCHEDULES]} value={person} onValueChange={setPerson} disabled={disabled}>
              <ComboboxTrigger aria-label="Notify" {...trigger}>
                <span className="truncate">{person}</span>
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput placeholder="Search people or schedules" />
                <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
                <ComboboxList>
                  <ComboboxGroup>
                    <ComboboxLabel>Team members</ComboboxLabel>
                    {options(PEOPLE)}
                  </ComboboxGroup>
                  <ComboboxSeparator />
                  <ComboboxGroup>
                    <ComboboxLabel>Schedules</ComboboxLabel>
                    {options(SCHEDULES)}
                  </ComboboxGroup>
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
        )}
      </Playground>
      <SpecimenSection title="Several picks" note="The list stays open while people pick." code={MULTI_CODE}>
        <div className="w-full max-w-md">
          <Combobox multiple autoHighlight items={MONITORS} value={picked} onValueChange={setPicked}>
            <ComboboxChips>
              <ComboboxValue>
                {picked.map((name) => (
                  <ComboboxChip key={name}>
                    <span className="truncate">{name}</span>
                  </ComboboxChip>
                ))}
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Add monitors" aria-label="Monitors" />
            </ComboboxChips>
            <ComboboxContent>
              <ComboboxEmpty>No monitors match.</ComboboxEmpty>
              <ComboboxList>{options(MONITORS)}</ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Typed tags" note="Add the same address twice, or one without an @, to see why it is refused." code={TAG_CODE}>
        <div className="w-full max-w-md">
          <Field>
            <FieldLabel htmlFor="cb-to">Recipient emails</FieldLabel>
            <ComboboxTagInput
              id="cb-to"
              value={to}
              onValueChange={setTo}
              validate={(candidate) => EMAIL.test(candidate)}
              separators={[",", " "]}
              placeholder="oncall@example.com"
              hint="Enter or comma adds an address"
            />
          </Field>
        </div>
      </SpecimenSection>
    </>
  );
}
