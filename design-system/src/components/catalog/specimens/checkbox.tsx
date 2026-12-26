"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@tallwatch/ui/primitives/field";
import { Label } from "@tallwatch/ui/primitives/label";
import { useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { MONITORS } from "./fixtures";

const SCOPES = [
  { title: "Read", text: "List monitors, incidents, on-call and status pages." },
  { title: "Write", text: "Create or update monitors, and acknowledge or resolve incidents." },
];

const DESCRIPTION_CODE = `<Field orientation="horizontal">
  <Checkbox id="ssl" disabled />
  <FieldContent>
    <FieldLabel htmlFor="ssl">Warn before the SSL certificate expires</FieldLabel>
    <FieldDescription>Only for https addresses.</FieldDescription>
  </FieldContent>
</Field>`;

const CARD_CODE = `<FieldLabel>
  <Field orientation="horizontal">
    <Checkbox checked={read} onCheckedChange={setRead} />
    <FieldContent>
      <FieldTitle>Read</FieldTitle>
      <FieldDescription>List monitors, incidents, on-call and status pages.</FieldDescription>
    </FieldContent>
  </Field>
</FieldLabel>`;

const SELECT_ALL_CODE = `<Checkbox id="all" checked={all} indeterminate={some} onCheckedChange={toggleAll} />
<Label htmlFor="all">All monitors</Label>`;

export default function CheckboxSpecimen() {
  const [picked, setPicked] = useState<string[]>([MONITORS[0]]);
  const all = picked.length === MONITORS.length;
  return (
    <>
      <Playground
        controls={{ indeterminate: [false, true], "aria-invalid": [false, true], disabled: [false, true] }}
        code={(props) => `import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";

<div className="flex items-center gap-2">
  <Checkbox id="redirects" defaultChecked${props} />
  <Label htmlFor="redirects">Follow redirects</Label>
</div>`}
      >
        {(props) => (
          <div className="flex items-center gap-2">
            <Checkbox id="cb-redirects" defaultChecked {...props} />
            <Label htmlFor="cb-redirects">Follow redirects</Label>
          </div>
        )}
      </Playground>
      <SpecimenSection title="With a description" note="A disabled option fades, but the line that says why does not." code={DESCRIPTION_CODE}>
        <div className="flex w-full max-w-sm flex-col gap-5">
          <Field orientation="horizontal">
            <Checkbox id="cb-notify" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="cb-notify">Notify status page subscribers</FieldLabel>
              <FieldDescription>Emails confirmed subscribers about this update.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="cb-ssl" disabled />
            <FieldContent>
              <FieldLabel htmlFor="cb-ssl">Warn before the SSL certificate expires</FieldLabel>
              <FieldDescription>Only for https addresses.</FieldDescription>
            </FieldContent>
          </Field>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Cards" note="Wrap the whole field in a label and it becomes a card." code={CARD_CODE}>
        <div className="grid w-full max-w-sm gap-2">
          {SCOPES.map((scope, i) => (
            <FieldLabel key={scope.title}>
              <Field orientation="horizontal">
                <Checkbox defaultChecked={i === 0} />
                <FieldContent>
                  <FieldTitle>{scope.title}</FieldTitle>
                  <FieldDescription>{scope.text}</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </div>
      </SpecimenSection>
      <SpecimenSection title="Select all" note="The top box follows the rows below it." code={SELECT_ALL_CODE}>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="cb-all"
              checked={all}
              indeterminate={picked.length > 0 && !all}
              onCheckedChange={(on) => setPicked(on ? [...MONITORS] : [])}
            />
            <Label htmlFor="cb-all">All monitors</Label>
          </div>
          {MONITORS.map((name) => (
            <div key={name} className="flex items-center gap-2 ps-6">
              <Checkbox
                id={`cb-${name}`}
                checked={picked.includes(name)}
                onCheckedChange={(on) => setPicked((p) => (on ? [...p, name] : p.filter((x) => x !== name)))}
              />
              <Label htmlFor={`cb-${name}`}>{name}</Label>
            </div>
          ))}
        </div>
      </SpecimenSection>
    </>
  );
}
